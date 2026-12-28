## Samasya

**Us program ko theek karo jise batana hai ki type kiye hue kaunse gaon ke naam asal mein ek hi hain.**

```text
Input            Output
1                2
4                1 1 3 1
0917 095D
0917 0922 093C
0917 0922
0917 095D
```

Naam 1, 2 aur 4 ke code points ek jaise ho jaate hain, isliye teeno number 1 dikhate hain. Naam 3 mein nukta mark nahi hai, wo akela rehta hai: 2 alag naam.

## Samasya samjho

- Screen ki ek hi tasveer kai tarah se rakhi ho sakti hai.
- Chhoota hua mark asli farq hai; do azaad marks ka kram nahi.
- Wide aur circled digits seedhe digits hi hain, bas kapde alag hain.

> **Note:** Jo model ye step chhod deta hai, wo ek hi gaon ko do words ki tarah seekhta hai, aur har ek ko aadhe examples milte hain.

## Hal tak pahuncho

### Example 1: ek ghar ka number

Pehle `0915 FF13` lo aur phir `0915 0033`. Kharab program wide digit ko waisa hi rakhta hai, isliye do groups banata hai. NFKC se dono `0915 0033` ban jaate hain, aur dono ko number 1 milta hai.

**Kyun ye example?** Yahan sirf form ka chunaav maayne rakhta hai, isliye ek galti akeli dikh jaati hai.

### Brute force

Har naam ko kholo aur pehle ke saare naamon se milao. 5000 naamon par ye lagbhag 12 million comparisons hain.

### Optimal

Galtiyan do hain. Program `key` dhoondta hai par `name` rakhta hai, isliye jis naam ka type kiya roop uska normal form nahi hai, wo dobara kabhi nahi milta: `key` rakho. Aur `NFC` sirf marks jodta hai; compatibility forms ko chhod deta hai, isliye `NFKC` lo (`NFKD` bhi chalega). Phir dictionary har naam ka jawab ek step mein deti hai.

## Code likho

Input padho, `same_name_groups` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · m) hai aur extra space O(n · m) hai.

Aam galti: Bachne ke liye saare marks phenk dena. Tab do alag gaon, ek nukta wala aur ek bina nukta, ek ho jaate hain.

**Ek baar normalise karo, aur uske baad sirf normal form use karo.**
