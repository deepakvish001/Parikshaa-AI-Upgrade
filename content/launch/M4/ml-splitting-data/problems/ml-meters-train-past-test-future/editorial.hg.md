## Samasya

**Har round mein purani rows aur baad ki rows gino aur unke average use ki tulna karo.**

```text
Input              Output
2                  2 4
6 4 0 1 2          2 1
4 1 2 6 3 5        2.000000 8.750000
12 10 14 20 9 16   0 2 2
3 1 2 0 1          2 0 1
1 1 3              0.000000 0.000000 4.000000
5 7 10
```

Round 0 din 4 se shuru hota hai aur ek din gap hai, isliye sirf din 1 aur 2 sikhate hain: 14 minus 12 yaani 2. Round 1 mein din 3 aur 4 bhi unke saath aa gaye hain.

## Samasya samjho

- Side din se tay hota hai, list mein row ki jagah se kabhi nahi.
- Gap pehle test din se theek pehle khatam hota hai, aur window gap se theek pehle.
- Kisi round mein ek side khaali ho sakta hai. Uski ginti phir bhi print hoti hai.

> **Note:** Bada drift batata hai ki use time ke saath badal raha hai. Mili hui rows ka test ise chhupa deta.

## Hal tak pahuncho

### Example 1: ek hafte ki readings

Din 1 se 6 par 10, 20, 30, 40, 50, 60 hai. `first` 5, `window` 2, `gap` 1, `horizon` 2 lo. Test ke din 5 aur 6 hain, average 55. Gap din 4 hai. Train ke din 2 aur 3 hain, average 25. Drift 30 hai.

**Kyun ye example?** Isme gap aur window saath aate hain, jahan borders mein gadbad aasani se hoti hai.

### Brute force

Har round mein har row dekho. 40,000 rows aur 20,000 rounds par ye 800 million baar dekhna hai, bahut dheema.

### Optimal

Rows ko din se sort karo. Ab har round ka har side sorted list ka ek block hai. Left binary search wo pehli jagah deti hai jahan din border se kam nahi, aur chaaron borders isi tarah ke hain, kyunki har range apni shuruaat ko leti hai aur ant ko chhodti hai. Ginti do jagahon ka farq hai. 0 se shuru hone wale running sum mein total do sums ka farq hai. Borders ka poora array ek hi search mein jaata hai, isliye rounds par loop nahi lagta.

## Code likho

Input padho, `future_rounds` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((n + rounds) log n) hai aur extra space O(n + rounds) hai.

Aam galti: List ki aakhri rows ko future maan lena. Parchiyan kisi bhi kram mein aayi thi, isliye pehle sort karo.

**Time line ka ek border sorted list mein ek jagah hai, aur do jagahon ke beech ka farq hi block hai.**
