## Samasya

**Ek rod par `n` choodiyan hain jinke sizes `s_1 … s_n` hain. Use bubble sort se sort karo: baayein se daayein chalo, jab bhi baayein wala padosi strictly bada ho to do padosiyon ko swap karo, aur passes tab tak dohrao jab tak ek pass me koi swap na ho. Swaps ki kul ginti print karo.**

```
Input:
5
7 3 9 2 5

Output:
6
```

Pass 1 7 aur 3, phir 9 aur 2, phir 9 aur 5 swap karta hai, aur rod `3 7 2 5 9` ban jaati hai. Pass 2 do baar swap karke `3 2 5 7 9` deta hai. Pass 3 ek baar swap karta hai aur rod sorted ho jaati hai. Pass 4 ko swap karne ko kuch nahi milta. Kul 3 + 2 + 1 = 6 swaps.

## Samasya samjho

> **Note:** "Kitne swaps" process ka sawaal hai, sirf result ka nahi. Sorted rod hamesha same hoti hai, par alag sorts wahan alag ginti ke swaps se pahunchte hain. Yahan process tay hai: bubble sort, sirf padosi.

Statement ko tod kar dekho:

- **Sirf padosi swap hote hain.** Ek swap me choodi 1 jagah hilti hai.
- **Strictly bada swap hota hai, barabar rehta hai.** Size 4 ki do choodiyan saath me pehle se order me hain.
- **Passes tab tak dohraate hain jab tak ek pass me koi swap na ho.** Tab rod sorted hai, aur hum ruk jaate hain.
- **Hum swaps ginte hain, passes nahi aur comparisons nahi.**

Hal ka dhaancha:

```
sizes -> one number, the swaps bubble sort makes
```

### Input ke sawaal

- Kitni choodiyan? **1 se 2000.** 1 choodi ke saath koi jodi hi nahi hai.
- Size kitna bada? **10^9 tak**, jo phir bhi `int` me aata hai.
- Kya sizes dohra sakte hain? **Haan**, aur barabar padosi kabhi swap nahi hote.

### Output ke sawaal

- Answer kitna bada ho sakta hai? Har swap choodiyon ki ek jodi ko hamesha ke liye sahi order me rakh deta hai (ye hum neeche prove karte hain). Rod me zyada se zyada `n(n − 1)/2` jodiyan hain, jo `n = 2000` ke liye **1999000** hai. 32-bit seema 2147483647 hai, to `int` kaafi hai. Yahan 64-bit nahi chahiye, aur andaaza lagaane ki jagah ye har baar check karna chahiye.

## Hal tak pahuncho

Chalo kuch rods haath se chalate hain.

**Example 1:** sample, `7 3 9 2 5` → 6. Index 0 se haath se, pass 1:

- `j = 0`: 7 > 3, swap: `3 7 9 2 5`, swaps = 1.
- `j = 1`: 7 < 9, kuch nahi.
- `j = 2`: 9 > 2, swap: `3 7 2 9 5`, swaps = 2.
- `j = 3`: 9 > 5, swap: `3 7 2 5 9`, swaps = 3.

Sabse badi choodi, 9, **bubble** hokar end tak pahunch gayi. Pass 2 aur 3 2 aur 1 swaps jodte hain, aur pass 4 koi nahi karta.

**Kyun ye example?** Ye dikhata hai ki badi choodi ek pass me daayein chalti hai, jabki chhoti choodi 2 har pass me sirf 1 jagah baayein hilti hai.

**Example 2:** `4 4 2 4` → 2.

**Kyun ye example?** Aage ke do barabar 4 swap nahi hone chahiye. Jo program `>=` par swap karta hai wo unhe ginta hai aur bada answer deta hai.

**Example 3:** `6 5 4 3 2 1` → 15.

**Kyun ye example?** Ye 6 choodiyon ka worst case hai. Har jodi out of order hai, aur 6 · 5 / 2 = 15. Ye us bound ko bhi check karta hai jo humne type ke liye use kiya.

Observations:

- Pass 1 ke baad sabse badi choodi end par hai. Pass `k` ke baad aakhri `k` jagah final hain. To har pass ek jagah pehle ruk sakta hai.
- End ke paas wali chhoti choodi har pass me sirf 1 jagah baayein hilti hai. Isliye jab sabse chhoti aakhir me ho to bubble sort ko bahut passes chahiye.
- Bubble sort **stable** hai: barabar choodiyan kabhi swap nahi hoti, to unka order bana rehta hai.

**Ginti out-of-order jodiyon ki ginti kyun hai.** Jagah `i < j` ki us jodi ko jisme `s_i > s_j` ho **inversion** kaho. Do out-of-order padosiyon ko swap karna theek wahi ek jodi theek karta hai, aur koi doosri jodi nahi badalti, kyunki har doosri choodi dono ke relative apni jagah rakhti hai. To har swap inversions ki ginti theek 1 se ghataata hai. Sorted rod me 0 inversions hain. To swaps ki ginti theek shuru ke inversions ki ginti hai, passes kisi bhi order me chalein. Example 2 me inversions wo do jodiyan (4, 2) hain jinme 4 pehle aur 2 baad me hai.

### Brute force

Bubble sort bilkul waisa likho: `n − 1` passes, har ek har padosi jodi compare karta hai, koi early stop nahi.

```
swaps = 0
repeat n - 1 times:
    for j in 0 .. n - 2:
        if a[j] > a[j + 1]:
            swap a[j], a[j + 1]
            swaps = swaps + 1
```

Kya `n − 1` passes hamesha kaafi hain? Haan: har pass unsorted hisse ki sabse badi choodi ko uski final jagah par le jaata hai, to `n − 1` passes ke baad sirf 1 choodi bachti hai, aur wo apni jagah par hai. Ye lagbhag `n²` comparisons karta hai, `n = 2000` ke liye 4 million, jo Python me bhi tez hai.

### Optimal

Yahan seedha sach ye hai ki simulation khud hi solution hai, hum bas use halka karte hain. Lesson se do chhote badlaav:

- **Early stop:** agar ek pass me koi swap nahi, to rod sorted hai. Ruko.
- **Chhota hota end:** har pass ke baad aakhri jagah final hai, to agla pass ek jodi kam compare karta hai.

Sorted rod par ye 1 pass hai, O(n). Worst case me ye phir bhi O(n²) hai, kyunki answer khud 1999000 swaps ho sakta hai aur simulation har swap par 1 step karta hai. Inversion wala nazariya ek doosra sahi program bhi deta hai: do loops se un jodiyon `i < j` ko gino jinme `a[i] > a[j]`, kuch bhi hilaaye bina. Yahan dono O(n²) hain. Bahut bade `n` ke liye tum merge sort se O(n log n) me inversions ginoge, par `n ≤ 2000` ko iski zaroorat nahi.

Ab lalchaane wale galat raaste.

**Galat raasta 1: `a[j] >= a[j + 1]`.** "Bada ya barabar, daayein bhejo." **Par ye galat answer deta hai!** Barabar padosi swap hote hain aur gine jaate hain. Usse bura, early stop ke saath ye kabhi khatam nahi hota, kyunki do barabar choodiyan har pass me swap hoti rehti hain.

**Galat raasta 2: sirf ek pass.** Ek pass sort karta hua lagta hai, kyunki sabse badi end par chali jaati hai. `7 3 9 2 5` par ek pass 6 nahi, 3 swaps ginta hai.

**Galat raasta 3: inner loop ek kam.** `j < end` ki jagah `j < end − 1` likhne se har pass ki aakhri jodi chhoot jaati hai. Door wale siron ki choodi shayad kabhi compare hi na ho.

> **Note:** Padosi jodiyon `(j, j + 1)` ke loop me aakhri jodi me `j + 1 = end` hai, to loop `j < end` hai. 2-element rod par aakhri jodi haath se check karo.

## Code likho

Pehle sanity checks:

- Kya swap test strict hai, `a[j] > a[j + 1]`?
- Kya pass loop bina swap wale pass ke baad rukta hai?
- Kya inner loop aakhri jodi tak pahunchta hai, `j + 1 = end`?
- Kya counter har swap par ek baar badhta hai, har comparison par nahi?
- `n = 1` ke liye, kya program array ke bahar padhe bina 0 print karta hai?

C++ program:

```cpp
int swaps = 0;
int end = n - 1;
while (true) {
    bool swapped = false;
    for (int j = 0; j < end; j++) {
        if (a[j] > a[j + 1]) {
            swap(a[j], a[j + 1]);
            swaps++;
            swapped = true;
        }
    }
    if (!swapped) break;
    end--;
}
cout << swaps << '\n';
```

Wahi Java me, jahan do `int` values ek temporary variable se swap hoti hain:

```java
int swaps = 0;
int end = n - 1;
while (true) {
    boolean swapped = false;
    for (int j = 0; j < end; j++) {
        if (a[j] > a[j + 1]) {
            int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
            swaps++;
            swapped = true;
        }
    }
    if (!swapped) break;
    end--;
}
System.out.println(swaps);
```

[[code-tabs]]

`n = 1` ke liye `end` 0 hai, inner loop kuch nahi karta, pehle pass me koi swap nahi hota, aur program 0 print karta hai.

## Jaancho aur seekho

Chalo code ko sample 1 par chalate hain aur swaps aur har pass ka end dekhte hain.

[[visual:bangle-swaps-dry-run]]

**Time complexity:** worst case me O(n²) (ulti rod `n = 2000` ke liye 1999000 swaps karti hai), pehle se sorted rod par O(n).

**Space complexity:** sizes ke liye O(n).

Tests jo edge cases cover karte hain:

- 1 choodi, aur order me aur bina order ke 2 choodiyan.
- Saare sizes barabar, aur `2 2 1 1` jaisi jodiyan, jahan barabar wali swap karne se zyada gina jaata.
- Sabse chhoti choodi end par (wo har pass me 1 jagah hilti hai) aur sabse badi aage (1 pass use le jaata hai).
- Sirf pehli jodi ya sirf aakhri jodi out of order.
- 2000 choodiyon ki ulti rod, sabse bada answer.

Aam galtiyan:

- `>` ki jagah `>=`.
- 1 pass ke baad ruk jaana.
- Inner loop jo aakhri jodi chhod de.
- Swaps ki jagah comparisons ginna.

Is chapter ke related problems: `insertion-shift-tally` insertion sort ke shifts ginta hai, aur `bubble-rounds-early-stop` isi sort ke passes ginta hai.

Interview follow-ups:

- **Kya same rod par insertion sort alag ginti ke moves karega?** Nahi: uska har shift bhi theek ek inversion theek karta hai, to ginti barabar hai.
- **Agar `n` 2 · 10^5 hota to?** Answer lagbhag 2 · 10^10 tak ja sakta hai, jise 64-bit chahiye, aur simulation bahut slow hai. Tab merge sort se inversions gino.

**Revision card:** strict `>`; passes tab tak dohrao jab tak ek me koi swap na ho; swaps = inversions, zyada se zyada `n(n − 1)/2`, to `n ≤ 2000` ke liye `int` kaafi hai.

**Har padosi swap theek ek out-of-order jodi theek karta hai, to swaps ginna inversions ginna hai.**
