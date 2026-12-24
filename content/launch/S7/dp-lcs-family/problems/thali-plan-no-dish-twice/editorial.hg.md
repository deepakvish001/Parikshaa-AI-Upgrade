## Samasya

**Sabse zyada score wala saanjha dish plan batao jisme koi dish lagaataar do baar na aaye.**

```text
Input                                                 Output
5 2 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1   7
aab
abab
```

List aab aur abab hain, a ka score 5 aur b ka 2 hai. Plan aab ka score 12 hota, par uske do a padosi hain. To best allowed plan ab hai, score 7.

## Samasya samjho

- Plan dono list ka kram rakhta hai par dishes chhod sakta hai.
- Sirf plan ki padosi dishes alag honi chahiye.
- Score jodte hain, to chhota plan lambe se jeet sakta hai.

> **Note:** Normal best saanjhi list se dohraav hatana kaam nahi karta, kyunki koi doosri list zyada score de sakti hai.

## Hal tak pahuncho

### Example 1: do record kaam bachate hain

Maano dal ka score 9 hai. Ab tak ka best plan 12 ka hai aur dal par khatam hota hai. Doosra 10 ka hai aur rice par khatam hota hai. Ab dono list me nayi dal aati hai. Pehla plan use nahi le sakta. Doosra le sakta hai aur 19 ho jaata hai. Sirf pehla plan haath me hota to is jagah jodne ko kuch nahi hota.

**Kyun ye example?** Isse dikhta hai ki jo dish best plan nahi le sakta, uska jawab doosra record deta hai.

### Brute force

Pehli list ka har subset lekar check karo. Hazaar dishes ke subsets bahut zyada hain.

### Optimal

Jab `a` ka letter `x`, `b` ki kisi jagah se match ho, to naya plan `x` ka score plus wo best purana plan hai jo `x` par khatam nahi hota. Do record rakho: best score uske letter ke saath, aur alag letter wala best score. Inme se ek hamesha fit hota hai. Ye record `b` ke har column ke liye rakho. Row me aage badhte hue beete columns ko jodte jaao, sirf pichhli rows ki values se.

## Code likho

Input padho, `variedPlan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:thali-plan-no-dish-twice-run]]

Time complexity O(n · m) hai aur extra space O(m) hai.

Aam galti: usi row me column ki nayi value use kar lena, jisse `a` ki ek dish do baar lag jaati hai.

**Jab niyam aakhri letter par tika ho, to alag letters wale do best rakho.**
