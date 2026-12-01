## Samasya

**Ek strip par `n` stamps hain jinke catalogue numbers `c_1 … c_n` hain. Use insertion sort se sort karo: doosre stamp se har stamp ko uthao, uske baayein har strictly bade number wale stamp ko ek jagah daayein khiskaao, aur stamp ko khaali jagah me rakh do. Ek stamp ka ek jagah hilna ek shift hai. Shifts ki kul ginti print karo.**

```
Input:
5
40 70 20 70 50

Output:
4
```

70 pehle se 40 ke baad hai, to 0 shifts. 20 pehle 70 aur phir 40 ko ek jagah daayein khiskaata hai: 2 shifts. Doosra 70 barabar 70 se milta hai aur rehta hai. 50 dono 70 ko khiskaata hai: 2 shifts. Kul 0 + 2 + 0 + 2 = 4.

## Samasya samjho

> **Note:** Insertion sort baayein ek sorted hissa rakhta hai jo ek ek stamp se badhta hai. Stamp `i` uthaane se pehle jagah 1 se `i − 1` pehle se order me hain. Ye tasveer dimaag me rakho, to har step check karna aasaan hai.

Statement ko tod kar dekho:

- **Uthaaya hua stamp alag rakha jaata hai.** Uske baayein ke stamps usse jagah nahi badalte. Wo ek ek karke daayein khaali jagah me khisakte hain.
- **Sirf strictly bade stamps khisakte hain.** Khisak pehle us stamp par rukta hai jo bada nahi, ya baayein siron par.
- **Ek shift matlab ek stamp ka ek jagah hilna.** Agar 3 stamps khisakte hain, to wo 3 shifts hain, chahe sirf 1 stamp insert hua.
- **Hum shifts ginte hain.** Comparisons nahi, aur ye bhi nahi ki kitne stamps ki jagah badli.

Hal ka dhaancha:

```
catalogue numbers -> one number, the shifts insertion sort makes
```

### Input ke sawaal

- Kitne stamps? **1 se 3000.** 1 stamp ke saath insert karne ko kuch nahi.
- Number kitna bada? **10^9 tak**, to `int` use rakh leta hai.
- Kya numbers dohra sakte hain? **Haan.** Duplicates kabhi ek doosre ke paar nahi khisakte.

### Output ke sawaal

- Answer kitna bada ho sakta hai? Har shift ek bade stamp ko us chhote stamp ke paar le jaata hai jo uske daayein shuru hua tha, aur aisi jodi phir kabhi nahi milti. To shifts zyada se zyada jodiyon jitne hain: `n = 3000` ke liye `n(n − 1)/2 = 4498500`. Ye 2147483647 se bahut neeche hai, to `int` kaafi hai.

## Hal tak pahuncho

Chalo kuch strips haath se chalate hain.

**Example 1:** sample, `40 70 20 70 50` → 4. Index 0 se haath se:

- `i = 1`, key = 70. `a[0] = 40` bada nahi. 0 shifts, 70 index 1 par rehta hai.
- `i = 2`, key = 20. `a[1] = 70` bada hai: wo index 2 par jaata hai (shift 1). `a[0] = 40` bada hai: wo index 1 par jaata hai (shift 2). Baayein siraa aa gaya, to 20 index 0 par jaata hai: `20 40 70 70 50`.
- `i = 3`, key = 70. `a[2] = 70` bada nahi. 0 shifts.
- `i = 4`, key = 50. Dono 70 khisakte hain (shifts 3 aur 4), phir `a[1] = 40` khisak rok deta hai. 50 index 2 par jaata hai: `20 40 50 70 70`.

**Kyun ye example?** Isme baayein siron tak ka khisak hai, beech me rukne wala khisak hai, aur ek barabar stamp hai jo nahi khisakna chahiye.

**Example 2:** `10 20 30 40 60 50` → 1.

**Kyun ye example?** Strip lagbhag sorted hai. Pehle 5 stamps me se har ek sirf 1 comparison leta hai, aur 50 1 shift leta hai. Yahin insertion sort chamakta hai.

**Example 3:** `8 8 3 8 3` → 5.

**Kyun ye example?** Har jagah duplicates. Aakhri 3 teen 8 ko khiskaata hai aur pehle 3 par rukna chahiye. Jo program barabar numbers ke paar bhi jaata hai wo bahut zyada shifts ginta hai.

Observations:

- Insertion sort ka kaam lagbhag `n` comparisons hain jo khisak rokte hain, plus har shift par 1 step. To time **O(n + shifts)** hai. Sorted strip O(n) leti hai, ulti strip O(n²).
- Har shift theek ek out-of-order jodi theek karta hai (ek **inversion**: chhote se pehle bada stamp). To shifts ki ginti shuru ke inversions ki ginti ke barabar hai. Same strip par bubble sort bhi utne hi swaps karta hai.
- Kyunki barabar stamps kabhi ek doosre ke paar nahi jaate, insertion sort **stable** hai.

### Brute force

Sabse seedhi tasveer: naye stamp ko baayein padosi se swap karke baayein le jao jab tak wo padosi strictly bada ho. Har swap bade stamp ka ek shift hai.

```
for i in 1 .. n - 1:
    j = i
    while j > 0 and a[j - 1] > a[j]:
        swap a[j - 1], a[j]
        shifts = shifts + 1
        j = j - 1
```

Ye sahi aur saaf hai. Har swap 3 writes hai, to ye asli insertion sort se lagbhag 3 guna memory kaam karta hai, par `n = 3000` ke liye zyada se zyada 4498500 swaps phir bhi tez hai.

### Optimal

Lesson wala insertion sort key ko saath ghaseetne ki jagah alag rakhta hai. Har step ek copy hai, `a[j + 1] = a[j]`, aur key end me ek baar likhi jaati hai. Hum har copy par counter me 1 jodte hain. Time O(n + shifts) hai, jo worst case me O(n²) hai, par simulate karte hue isse bachne ka koi tareeka nahi, aur limit `n ≤ 3000` isliye chuni gayi hai ki O(n²) theek rahe.

Seedhi baat: brute force aur optimal ki time complexity same hai. Optimal bas asli algorithm hai, har step me kam writes ke saath, aur yahi version tum aage ke problems me use karoge jahan strip khud maayne rakhti hai.

Ab lalchaane wale galat raaste.

**Galat raasta 1: `a[j] >= key`.** "Barabar ke paar jaana theek hai." **Par ye galat answer deta hai!** Key same number wale stamps ke paar khisak jaati hai. `6 6 6 6 6` par ye 0 ki jagah 10 shifts ginta hai, aur sort stable nahi rehta.

**Galat raasta 2: har insertion par ek baar ginna.** Kuch log tab 1 jodte hain jab stamp "hila". Sample par ye 2 deta hai, kyunki 20 aur 50 hile, par asal me 4 stamps khiske.

**Galat raasta 3: comparisons ginna.** Test se pehle `count++` rakhne se aakhri comparison bhi gina jaata hai, jo khisak rokta hai. Sorted strip par ye 0 ki jagah `n − 1` deta hai.

> **Note:** Counter us line par rakho jo shift karti hai, `a[j + 1] = a[j]`, aur kahin nahi. Tab ginti ka matlab theek wahi hai jo statement kehta hai.

## Code likho

Pehle sanity checks:

- Kya `i` doosre stamp (index 1) se shuru hota hai?
- Kya khisak ka test `j >= 0 && a[j] > key` hai, pehle `j >= 0` check karke?
- Kya counter har copy par ek baar badhta hai?
- Kya loop ke baad key `a[j + 1]` me likhi jaati hai?
- `n = 1` ke liye, kya outer loop bas nahi chalta aur 0 print hota hai?

C++ program:

```cpp
int shifts = 0;
for (int i = 1; i < n; i++) {
    int key = a[i];
    int j = i - 1;
    while (j >= 0 && a[j] > key) {
        a[j + 1] = a[j];
        shifts++;
        j--;
    }
    a[j + 1] = key;
}
cout << shifts << '\n';
```

Wahi Java me. Yahan swap ki zaroorat hi nahi, kyunki insertion sort swap ki jagah copy karta hai:

```java
int shifts = 0;
for (int i = 1; i < n; i++) {
    int key = a[i];
    int j = i - 1;
    while (j >= 0 && a[j] > key) {
        a[j + 1] = a[j];
        shifts++;
        j--;
    }
    a[j + 1] = key;
}
System.out.println(shifts);
```

[[code-tabs]]

Condition ke andar order maayne rakhta hai: `j >= 0` pehle test hota hai, to jab khisak baayein siron tak pahunchta hai tab `a[-1]` kabhi nahi padha jaata.

## Jaancho aur seekho

Chalo code ko sample 1 par chalate hain aur har khisak aur key ka har rakhna dekhte hain.

[[visual:stamp-shift-dry-run]]

**Time complexity:** O(n + shifts): sorted strip ke liye O(n), worst case me O(n²) (3000 ki ulti strip ke liye 4498500 shifts).

**Space complexity:** strip ke liye O(n); key ek extra variable hai.

Tests jo edge cases cover karte hain:

- 1 stamp, aur order me aur bina order ke 2 stamps.
- Saare numbers barabar, aur `2 2 1 1` jaisi jodiyan, jahan barabar ke paar jaane se zyada gina jaata.
- Sabse chhota stamp aakhir me (ek lamba khisak) aur sabse bada pehle (1 ke kai khisak).
- 3000 stamps ki lagbhag sorted strips, sirf thode shifts ke saath.
- Ulti strip, sabse bada answer.

Aam galtiyan:

- `>` ki jagah `>=`.
- Shifts ki jagah hile hue stamps ya comparisons ginna.
- `j >= 0` se pehle `a[j] > key` test karna.
- `a[j + 1] = key` se key wapas rakhna bhool jaana.

Is chapter ke related problems: `bubble-swap-tally` bubble sort ke swaps ke liye yahi number paata hai, aur `register-after-k-insertions` pehle `k` insertions ke baad strip print karta hai.

Interview follow-ups:

- **Bubble sort ke swaps aur insertion sort ke shifts same ginti kyun dete hain?** Dono har step me ek bade item ko ek chhote padosi ke paar le jaate hain, jo theek ek inversion theek karta hai.
- **Agar har number apni sorted jagah se zyada se zyada `k` jagah door ho, to insertion sort kitna tez hai?** Har stamp zyada se zyada `k` jagah khisakta hai, to O(n · k).

**Revision card:** key alag; tab tak khiskaao jab tak `j >= 0 && a[j] > key`; har copy par 1 gino; shifts = inversions, zyada se zyada `n(n − 1)/2`; O(n + shifts).

**Insertion sort sirf us gadbad ki keemat chukaata hai jo use milti hai: har shift par ek step, aur pehle se order wali strip ke liye lagbhag kuch nahi.**
