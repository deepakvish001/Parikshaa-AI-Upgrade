## Samasya

**Kitne dino ki reading nahi hai, aur unka sabse lamba lagataar hissa kahan hai?**

```text
Input           Output
1               5 5 2024-07-03
4
2024-07-08 12
2024-07-01 0
2024-07-05 -
2024-07-02 3
```

Log 1 se 8 July tak hai. Readings 1, 2 aur 8 tareekh ko hain. 5 tareekh ka dash us din ko cover nahi karta, to 3 se 7 tak 5 missing din ek hi run mein hain.

## Samasya samjho

- Range log ki har date se banti hai, dash wali rows se bhi.
- Din covered hai agar uski kisi bhi row mein number ho.
- 0 mm ki reading asli reading hai.

> **Note:** missing din aksar koi row hota hi nahi.

## Hal tak pahuncho

### Example 1: toota hua hafta

Rows hain 10 June par 4, 13 June par dash aur 14 June par 0. Range 10 se 14 June hai. 14 tareekh apne 0 se covered hai. Missing din 11, 12 aur 13 hain, to jawab 3, 3 aur 11 June hai.

**Kyun ye example?** isme bina likhe din aur sirf dash wala din dono mile hue hain.

### Brute force

Covered dates ko set mein daalo aur range mein ek ek din chalo, missing din par counter badhao aur covered din par zero karo. `d` dino ke liye `O(d)` hai, aur loop khud sambhalna padta hai.

### Optimal

`pd.date_range` range ka har din deta hai aur `isin` se covered wale hata dete hain. Bache dino mein do padosi ek run mein tabhi hain jab unme 1 din ka fark ho. Isliye `diff().dt.days != 1` har run ki shuruaat mark karta hai aur `cumsum` runs ko number deta hai. Us number se group karke size aur pehla din lo. `idxmax` pehla sabse bada deta hai, yaani pehle wala run.

## Code likho

Input padho, `missing_days` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k + d) hai aur extra space O(k + d) hai.

Aam galti: sirf rows par `isna` check karna. Jo din likhe hi nahi gaye unki check karne ko koi row nahi.

**Jo gayab hai use dekhne ke liye pehle wo banao jo hona chahiye tha.**
