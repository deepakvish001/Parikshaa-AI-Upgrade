## Samasya

**Sabse kam rank se padosi jodte jao jab tak kuch fit ho, aur itna tez ki bahut lambi row bhi chale.**

```text
Input           Output
1               4
7 3 4           0 5 0 4
0 1 2 3 0 1 2
1 2
4 3
5 4
```

Rank 0 dono 1 2 ko 4 banata hai, rank 1 4 3 ko 5 banata hai, aur rank 2 ko apna pair kabhi nahi milta, isliye 0 5 0 4 bachta hai.

## Samasya samjho

- Rank faisla karti hai, jagah nahi: sabse right wala jod pehle ho sakta hai.
- Ek hi pair ki jagahon mein left wali pehle judti hai.
- Naya symbol sirf zyada rank wale rules ka hissa ho sakta hai.

> **Note:** Teesri baat ki wajah se hi ek ek jagah jodne par office wala jawab aata hai. Jab tak rank `r` chal rahi hai, na koi kam rank aa sakti hai, na rank `r` ki nayi jagah.

## Hal tak pahuncho

### Example 1: ek chhota roll

Row `a b c d`, ranks: `b c` 0, `a b` 1, `c d` 2. Teeno pairs intezaar mein hain. Rank 0 bahar aati hai: `a [bc] d`. Phir `a b` aata hai, par `a` ke baad ab `bc` hai: phenk do. Phir `c d`: `c` ki jagah ja chuki hai, phenk do. Ant mein 3 symbols.

**Kyun ye example?** Teen mein se do entries jhoothi hoti hain, jod ke har taraf se ek.

### Brute force

Har rule ke liye row padhna 20,000 guna 100,000 steps tak jaata hai, do billion.

### Optimal

Saare pata pairs heap mein rank se, phir jagah se rakho. Sabse chhota nikaalo. Uski jagah zinda ho aur pair ki rank wahi ho to jodo: left jagah ko naya symbol milta hai, right wali gayi mark hoti hai aur links use laangh jaate hain. Har taraf ka pair daalo. Har jod ek symbol ghatata hai, isliye kul 3n se zyada entries nahi banti.

## Code likho

Input padho, `merge_roll` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((n + m) log n) hai aur extra space O(n + m) hai.

Aam galti: Kisi ko gaya mark na karna. Tab purani entry nigle hue symbol ko dhoondh kar dobara jod deti hai.

**Purani entries ko rehne do, aur bahar aane par hi row se milao.**
