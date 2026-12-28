## Samasya

**Batao ki ring mein tukde ghumane ke `s` rounds ke baad har shed ke paas kya hai, aur har belt kitna le ja chuki hai.**

```text
Input                         Output
1                             1.000000 2.000000 3.000000 404.000000
3 4 1                         11.000000 20.000000 30.000000 40.000000
1 2 1                         100.000000 220.000000 330.000000 400.000000
1.00 2.00 3.00 4.00           1 2 1
10.00 20.00 30.00 40.00
100.00 200.00 300.00 400.00
```

Ek round mein har shed ne ek tukda joda hai. Shed 0 ko aakhri jagah shed 2 se mili, isliye 4 se 404 bana; uski baaki jagah pehle jaisi hain.

## Samasya samjho

- Bhejne wala apni copy rakhta hai, isliye adhoore sums buffers mein tab tak rehte hain jab tak badle na jaayen.
- Jodna `k - 1` rounds ke baad ruk jaata hai. Ek aur round kisi shed ko do baar ginta.
- Belts ki gintiyan alag hain, kyunki tukdon ke size alag hain.

> **Note:** Poore run mein ek belt do buffers se kam le jaati hai, sheds kitne bhi hon. Isiliye ring badi tables ke liye achhi hai.

## Hal tak pahuncho

### Example 1: do sheds

Buffers (1, 5) aur (2, 7) hain, ek ek jagah ke tukde. Round 1 jodta hai: shed 1 ko 1 milta hai aur uske paas (3, 7) hai; shed 0 ko 7 milta hai aur uske paas (1, 12). Round 2 badalta hai: shed 0 12 bhejta hai, shed 1 3. Dono ke paas (3, 12) hai.

**Kyun ye example?** Isme dono hisse dikhte hain, aur har shed pehle sirf ek tukda poora karta hai.

### Brute force

Har shed aakhri mila tukda yaad rakhe, saare parcel copy karo, phir unhe number by number pahunchao. Sabse bade case mein ye seedhe loops mein 198 · 600 numbers aur 198 · 100 parcels hain.

### Optimal

Tukdon ke number ka peechha karo. Shed `i` round `r` mein wahi bhejta hai jo shed `i - 1` ne round `r - 1` mein bheja tha, aur aise hi round 0 tak: tukda `(i - r) mod k`. Niyam dono hisson mein wahi hai. Isliye har round `k` slice operations hai: jab tak `r < k - 1` ho `+=`, uske baad `=`. `sizes` ke running sums se slices milte hain.

## Code likho

Input padho, `ring_state` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s · (k + n)) hai aur extra space O(k · n) hai.

Aam galti: Doosra hissa phir se tukda `i` se shuru karna. Us pal shed `i` ke paas bhara hua tukda `i + 1` hota hai, aur tukda `i` adhoora hai.

**Pehle har shed mein ek tukda poora karo, phir bhare tukdon ko chalne do.**
