## Samasya

**Alag speeds ki machines ke `T` ghante lots me baanto aur sabse zyada kamaao.**

```text
Input   Output
4 2 2   34
1 3
4 4
3 5
3 1
2 3
```

Ek lot ko zyada se zyada 3 * 2 = 6 kg mil sakte hain, aur saare lots ko 8 kg. 5 aur 4 rupaye wale lots ko 3 aur 4 kg milte hain. 3 rupaye wale lot ke liye 1 kg bachta hai: 15 + 16 + 3 = 34.

## Samasya samjho

- Lot ek hi pal me do machines par nahi ho sakta.
- Lot ko badalna muft hai, ghante ke beech me bhi.
- Lot adhoora reh sakta hai.

> **Note:** Jawab ke liye sirf matra chahiye, machines ka plan nahi.

## Hal tak pahuncho

### Example 1: mehenga lot dheemi machine par

Speeds 2 aur 1, `T = 1`. Lot A me 1 kg hai, 3 rupaye wala, lot B me 2 kg, 2 rupaye wala. Ek lot ko 2 kg mil sakte hain aur do lots ko 3 kg. To A ko 1 aur B ko 2 milte hain, aur kamaai 3 + 4 = 7 hai. Plan me B poore waqt tez machine par hai, aur A dheemi par.

**Kyun ye example?** Sabse mehenge lot ko sabse tez machine dene par B ko sirf 1.5 kg milte hain, aur kamaai 6 hai.

### Brute force

Har lot ke har machine par ghanton ka linear program sahi hai, par usme 3 million unknowns hain.

### Optimal

Koi bhi `k` lots ek waqt par zyada se zyada `k` machines lete hain, to milkar `T` guna `k` sabse badi speeds se zyada nahi paate. Ulta bhi sach hai: ye saari limits rakhi jaayein to plan banta hai. Hamesha sabse tez machines un lots ko do jinka kaam sabse zyada bacha hai, aur barabar lots baant lein. Aisi limits polymatroid hain, aur wahan sabse mehenge lot se neeche wala greedy best hai. Naye lot ko `limit[k]` minus ab tak ki `k - 1` sabse badi matra me se sabse chhoti value milti hai. `m` se bade `k` ke liye sirf total kaam aata hai.

## Code likho

Input padho, `bestValue` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cardamom-polishers-unequal-spe-run]]

Time complexity O(n log n + n · m) hai aur extra space O(n + m) hai.

Aam galti: Sirf ek akele lot aur saare lots ki limit check karna.

**Pata karo ki kaunsi matra possible hai, aur ghadi bhool jao.**
