## Samasya

**Base se jude `k` camps chuno aur unhe best points minus doori ke saath ghoomo.**

```text
Input      Output
4 3        12
5 4 6 10
1 3
1 1
2 4
```

Chain base, 2, 4 se 19 points aur 7 doori, yaani 12.

## Samasya samjho

- Chune camps base se jude hone chahiye, kyunki tum chalkar jaate ho.
- Raasta lautna ho to do baar chalta hai, aage hi ruk jao to ek baar.
- Camps ki ginti theek k honi chahiye.

> **Note:** k majboor kare to kamzor camps tak chalna padta hai aur value negative ho sakti hai.

## Hal tak pahuncho

### Example 1: do leaves wala fork

Base se leaves 2 aur 6 ki doori par hain. Teeno camps dekhne ke liye paas wale leaf par jaakar lauto, phir door wale par. Doori 2 + 2 + 6 = 10. Ulta kram 14 ka padta hai.

**Kyun ye example?** Isse dikhta hai ki door wali taraf khatam karna chahiye, wo raasta ek baar bach jaata hai.

### Brute force

k camps ka har set try karo, juda hona check karo, aur sabse gehre camp par khatam karo. Sets exponential hain.

### Optimal

Camp aur size ke liye do numbers rakho. Closed: subtree me wo best walk jo camp par laut aaye. Open: wo best walk jo neeche kahin khatam ho sakti hai. Size 1 par apne points se shuru karo. Child jodne ke liye size dono me baanto. Closed plus closed me raasta do baar lagta hai. Open ke liye ya to pehle wala hissa open aur child closed (do baar), ya pehle wala closed aur child open (ek baar). Jawab base ki size k wali open value hai.

## Code likho

Input padho, `bestTrek` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-way-camp-walk-of-k-camps-run]]

Time complexity O(n · k) hai aur extra space O(n · k) hai.

Aam galti: dono taraf ko open rehne dena. Walk ek hi jagah khatam ho sakti hai.

**Jab tree me walk kahin bhi khatam ho sakti ho, to lautne wali aur na lautne wali dono values rakho.**
