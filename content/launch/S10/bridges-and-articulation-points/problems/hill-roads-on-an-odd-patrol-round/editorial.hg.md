## Samasya

**Har sadak ke liye batao ki odd ginti ki sadkon wala koi round use karta hai ya nahi.**

```text
Input   Output
5 5     3
1 2     11100
2 3
3 1
3 4
4 5
```

Triangle 3 sadkon ka round hai, to uski sadkon ko 1 milta hai. Gaon 3 ke peeche wali poonch kisi round me chali hi nahi ja sakti, isliye sadak 4 aur 5 ko 0.

## Samasya samjho

- Round koi gaon dobara nahi leta, isliye ek gaon par milne wale do loops kabhi ek bada round nahi banate.
- Ek hi gaon jodi ki do sadkein 2 ka round hain, jo even hai.
- Jawab me har sadak ka ek character hai, input ke order me.

> **Note:** Sadak ko lambe raaste se `1` mil sakta hai, chahe uska apna chhota loop even ho.

## Hal tak pahuncho

### Example 1: ek even loop aur ek shortcut

Square 1-2-3-4 lo aur sadak 1-3 jodo. Square me 4 sadkein hain, par 1-2, 2-3, 3-1 ek 3 ka round hai, aur 1-3, 3-4, 4-1 bhi. Saari 5 sadkein inme se kisi me hain, to jawab `11111` hai.

**Kyun ye example?** Isse dikhta hai ki even loop ki sadak bhi odd round par ho sakti hai.

### Brute force

Har sadak ke do siron ke beech saare paths try karo aur even wala dhoondo. Paths ki ginti exponential badhti hai.

### Optimal

Sadkon ko aise groups me baanto ki ek group ki do sadkein hamesha ek common round par hon. Yahi biconnected hisse hain. Depth-first search inhe nikaalti hai: v me aane wali tree sadak naya group shuru karti hai jab `low[v] >= tin[p]`, warna p me aane wali sadak ke group me judti hai. Non-tree sadak apne neeche wale sire ke group me hoti hai. Asli baat: ek group ke andar agar koi bhi odd round hai, to har sadak kisi odd round par hai, kyunki sadak do alag paths se us odd round tak pahunchti hai, aur uske dono taraf me se ek ki length odd banti hai. Group me odd round theek tab hai jab koi non-tree sadak even depth antar wale gaon jode.

## Code likho

Input padho, `oddRoundRoads` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:hill-roads-on-an-odd-patrol-ro-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: groups todne ke liye bridge wala test lagana. Tab ek gaon par milne wale loops mil jaate hain.

**Odd round poore biconnected group ki property hai.**
