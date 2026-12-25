## Samasya

**Register mein har patient ki kaunsi row bachni chahiye?**

```text
Input    Output
1        8:icu 5:bone 9:eye
4
5 eye
8 icu
5 bone
9 eye
```

Sample 1 mein patient 5 ki do rows hain. Baad wali mein bone hai, isliye eye wali row hat jaati hai. Patient 8 aur 9 ek hi baar hain, isliye rehte hain.

## Samasya samjho

- Neeche wali row baad ki row hai.
- Kaunsi rows ek saath hain ye sirf patient number batata hai.
- Bachi rows register ke order mein rehti hain, number ke order mein nahi.

> **Note:** drop_duplicates pehli row rakhta hai jab tak tum kuch aur na bolo.

## Hal tak pahuncho

### Example 1: do baar shift hua patient

Rows lo: 2 icu, 6 eye, 2 burn, 2 icu. Patient 2 ki aakhri row chauthi hai, isliye answer 6:eye aur phir 2:icu hai.

**Kyun ye example?** Patient 2 ki pehli aur aakhri row dikhne mein same hain, par jagah alag hai, aur order jagah se tay hota hai.

### Brute force

Har row ke liye neeche ki saari rows mein wahi number dhundho. Ye quadratic hai aur 20000 rows par slow hai.

### Optimal

Yahan repeat ka matlab same pid hai, poori row nahi. Isliye subset='pid' do. Sabse nayi row chahiye, isliye keep='last' do. pandas bachi rows ko unki jagah par hi rakhta hai.

## Code likho

Input padho, `latest_entries` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per case hai aur extra space O(n) hai.

Aam galti: groupby aur last se ward sahi aate hain, par output patient number se sort ho jaata hai.

**Key ka naam batao aur ye bhi ki kaunsi copy jeetegi.**
