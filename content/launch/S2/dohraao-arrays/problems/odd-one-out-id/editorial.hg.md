## Samasya

**Hume `n` badge scans ka ek log milta hai. Har badge theek do baar aata hai, sivaay ek badge ke jo ek baar aata hai. Wahi ek badge print karna hai.**

```text
Input                          Output
7                              990
4102 815 990 4102 77 815 77
```

Badges 4102, 815 aur 77 do-do baar aate hain. Badge 990 sirf ek baar aata hai, isliye wo candidate abhi andar hai.

## Samasya samjho

Seedhe code par mat koodo. Agar pehle ek system se samasya samjhein, to baad me galtiyan kam hoti hain.

> **Note:** Ye revision ka problem hai, isliye statement auzaar ka naam nahi batata. Auzaar chunna bhi kaam ka hissa hai. "Har value kitni baar aati hai" ginti ka sawaal hai, aur yahan values itni chhoti hain ki index ban sakein.

Chalo statement ko uske **key parts** me todte hain:

- Hume `n` scans ka **ek log** milta hai, **bina kisi kram** ke.
- Badge **1 se `10^6`** tak ka number hai. Upar wali seema dhyaan se dekho: `10^6` khud ek asli badge hai.
- Har badge **theek do baar** aata hai, sivaay **theek ek** badge ke, jo **ek baar** aata hai.
- Hum wo **badge number** print karte hain, log me uski position nahi.

Poora program hum khud likhte hain, to pehle uska dhaancha likhte hain:

```cpp
int main() {
    // read n, then n badge numbers
    // count how many times each badge appears
    // print the badge whose count is odd
    return 0;
}
```

### Input ke baare me sawaal

- Kya log khaali ho sakta hai? **Nahi**. `n` kam se kam 1 hai, aur hamesha odd hai.
- Kya log sorted hai? **Nahi**. Ek badge ke do scans ek doosre se door ho sakte hain.
- Kya koi badge 3 ya 4 baar aa sakta hai? **Nahi**. Sirf ek ya do baar.
- Sabse bada badge kaunsa hai? **`10^6`**.

### Output ke baare me sawaal

- Ek number. Jawab hamesha theek ek hota hai.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
5 5 2          ->  2
```

**Kyun ye example?** Ye ek pair wala sabse chhota log hai. Akela badge aakhir me baitha hai.

```text
1 2 3 4 3 2 1  ->  4
```

**Kyun ye example?** Akela badge beech me hai, aur baaki har badge apne saathi se door hai. Sirf padosi dekhna kaam nahi karta.

```text
1 1000000 1    ->  1000000
```

**Kyun ye example?** Jawab sabse bada allowed badge hai. Ek box chhota count array yahan crash hota hai.

Kuch observations:

- Badges **zyada se zyada `10^6`** hain. Itna chhota hai ki har badge ko apna box mil sake: `cnt[badge]`.
- Ginne ke baad har box me 0, 1 ya 2 hai. Theek ek box me 1 hai.
- Yahan "1 hai" aur "odd number hai" ek hi baat hai. `cnt[badge] % 2 == 1` jaanchna tab bhi chalta hai jab kahani badal kar "har badge even baar aata hai" ho jaaye.

### Brute force

Har scan ke liye poora log dobara padho aur gino ki wo badge kitni baar aata hai:

```python
for k in range(n):
    times = 0
    for j in range(n):
        if ids[j] == ids[k]:
            times += 1
    if times == 1:
        print(ids[k])
        break
```

Ye sahi hai, par `n = 99999` par ye lagbhag `10^10` kadam le sakta hai. Bahut zyada dheema.

### Optimal

**`10^6 + 1`** boxes wala count array banao, taaki box `10^6` maujood ho. Har scan par `cnt[badge]` me 1 jodo. Phir `badge = 1, 2, ..., 10^6` par chalo aur pehla wo badge lautao jiski ginti odd hai.

Chalo pehle sample par haath se chalate hain, scan 0 se shuru karke:

- Scan 0: badge 4102, `cnt[4102] = 1`.
- Scan 1: badge 815, `cnt[815] = 1`.
- Scan 2: badge 990, `cnt[990] = 1`.
- Scan 3: badge 4102 phir se, `cnt[4102] = 2`.
- Scan 4: badge 77, `cnt[77] = 1`.
- Scans 5 aur 6: `cnt[815] = 2`, `cnt[77] = 2`.
- Boxes par chalo: 77 me 2, 815 me 2, 990 me 1. Jawab 990 hai.

Ek galat mod jo dekhne layak hai: hum `int[] cnt = new int[1000000]` likhte hain kyunki "badges das lakh tak jaate hain". Iske boxes 0 se 999999 tak numbered hain. Doosre sample par `cnt[1000000]++` Java me exception phenkta hai (C++ me ye chupchaap array ke bahar likh deta hai). **Seekh: `M` tak ki values ke array ko `M + 1` boxes chahiye. Har baar sabse badi value ko size se milao.**

> **Note:** Bonus idea. XOR ke do kaam ke niyam hain: `x ^ x = 0` aur `x ^ 0 = x`, aur kram se fark nahi padta. To agar hum saare `n` scans ka XOR lein, har pair kat jaata hai aur sirf akela badge bachta hai. Isme koi array nahi chahiye. Yaad rakhne wala auzaar count array hai; XOR isi khaas shakal ke liye ek badhiya trick hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya array me `10^6 + 1` boxes hain? Haan.
- Kya har scan par `+= 1` se jodte hain? Haan.
- Kya hum **ginti** (`cnt[badge] % 2`) jaanchte hain, badge number nahi? Haan.
- Kya hum badge number print karte hain, position nahi? Haan.
- C++ me kya bada array global hai, taaki stack overflow na ho aur wo zero se shuru ho? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam dekhte hain: har scan ek box bharta hai, aur walk us akele box par rukti hai jiski ginti odd hai.

[[visual:odd-one-out-id-dry-run]]

### Time complexity kya hai?

Ginti har scan par ek kadam hai, aur walk `10^6` boxes par ek baar jaati hai, isliye Time complexity `O(n + 10^6)` hai. XOR wali trick `O(n)` hai.

### Space complexity kya hai?

Count array ke liye `O(10^6)`, lagbhag 4 MB. XOR ko `O(1)` chahiye.

### Dilchasp observations

- Jab values chhoti hon, to value hi index ban sakti hai. Isse "kitni baar" ek array access ban jaata hai.
- Count array ka size **sabse badi value** se aata hai, `n` se nahi.
- Odd ginti "ginti 1 hai" se zyada tez jaanch hai, aur kharcha utna hi hai.

### Aam galtiyan

- `10^6` size ka array, jisse badge `10^6` ka box nahi hota.
- `cnt[badge] % 2 == 1` ki jagah `badge % 2 == 1` jaanchna.
- Badge number ki jagah akele scan ki position print karna.

### Hamare tests kin edge cases ko jaanchte hain

Ek scan wala log, akela badge pehle, aakhir me ya beech me, saath-saath pairs, akela badge 1 ya `10^6` ke barabar, aur aise logs jahan chhote odd badges pair me hain par jawab even hai.

### Interview follow-ups

- "Badges `10^18` tak jaate hain." Count array namumkin hai; XOR phir bhi chalta hai.
- "Do badges ek baar aate hain." XOR `a ^ b` deta hai; uska ek set bit badges ko do groups me baant deta hai, aur har group ka alag XOR.

**Reflection naye idea ko purane se jodta hai: ye frequency chapter ka count array hai, sabse badi value se size kiya hua, aur bonus shortcut ke roop me XOR.**
