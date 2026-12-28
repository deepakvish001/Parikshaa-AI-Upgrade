## Samasya

**Har missing reading ki jagah maujood readings ka average rakho.**

```text
Input               Output
2                   2
4                   2.000000 3.500000 5.000000 3.500000
2.00 nan 5.00 nan   2
2                   0.000000 0.000000
nan nan
```

Pehle case mein 2 aur 5 maujood hain, isliye average 7 / 2 = 3.5 hai aur dono gaps mein 3.5 aata hai. Doosre case mein kuch maujood nahi, isliye dono jagah 0 aata hai.

## Samasya samjho

- `nan` khoye hue ghante ka nishaan hai; `0` wo ghanta hai jisme kuch kharch nahi hua.
- Jawab ki lambai aur kram wahi rehta hai.
- Gaps ki ginti tumhare call ke baad input mein hoti hai, isliye copy par kaam karo.

> **Note:** Bhari hui value ek andaaza hai. Isse column ka average wahin rehta hai, par ye chhup jaata hai ki kuch khoya tha. Isi wajah se is chapter ka ek aage ka problem value ke paas ek nishaan bhi rakhta hai.

## Hal tak pahuncho

### Example 1: ek shaant dopahar

Readings 6, `nan`, 3, 9. Teen maujood hain aur unka jod 18 hai, isliye average 18 / 3 = 6. Bhara hua array 6, 6, 3, 9 hai.

**Kyun ye example?** Chaaron jagah se bhaag dete to 18 / 4 = 4.5 aata, isliye ye chhota case turant dikhata hai ki kaunsi ginti sahi hai.

### Brute force

Ek baar chalkar maujood readings ko jodo aur gino, dobara chalkar gaps bharo. 50,000 readings ke liye ye bhi kaafi tez hai; NumPy bas ise chhota aur tez banata hai.

### Optimal

`np.isnan` se gaps ka True/False array lo. Uska ulta maujood readings chunta hai, aur unka mean hi likhne wali value hai. Array ki copy lo aur jahan mark True hai wahan ye value likho. Mean se pehle dekho ki kahin har jagah gap to nahi: tab 0 likho.

## Code likho

Input padho, `fill_gaps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Poore array ka mean lena. Ek `nan` poore mean ko `nan` bana deta hai, aur phir koi gap nahi bharta.

**Pehle tay karo ki kaunsi values sach mein pata hain, phir sirf unhi se hisaab karo.**
