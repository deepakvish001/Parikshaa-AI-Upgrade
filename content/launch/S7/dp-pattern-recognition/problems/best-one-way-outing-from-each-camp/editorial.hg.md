## Samasya

**Har camp se shuru hone wali ek-taraf walk ka best score batao.**

```text
Input     Output
4         8 10 8 10
1 5 2 8
1 2 3
1 3 1
3 4 2
```

Camp 2 camp 4 tak chalkar sabse zyada paata hai: 5 − 3 + 1 − 1 + 2 − 2 + 8 = 10.

## Samasya samjho

- Walk lautti nahi, to har raaste ka kharcha ek baar lagta hai.
- Shuruaat par hi rehna bhi ek valid sair hai.
- Route ka har camp apni supply ek baar deta hai.

> **Note:** Best ant kisi bhi disha me ho sakta hai, camp 1 ki taraf bhi.

## Hal tak pahuncho

### Example 1: beech me ek ameer camp

Supplies 2, 9, 2 wali line, raaste 1 ke. Camp 1 se camp 2 jao: 2 − 1 + 9 = 10, ya camp 3 tak: 11. Camp 2 se kisi bhi taraf: 9 − 1 + 2 = 10.

**Kyun ye example?** Isse dikhta hai ki har camp ki apni best disha hoti hai.

### Brute force

Har camp se search shuru karo. 40000 camps par ye karib 1.6 billion visits hai.

### Optimal

Tree ko camp 1 par root karo. Leaves se upar har camp ke liye child me jaane ka best aur second best gain nikalo. Phir root se neeche har child ke liye upar jaane ka gain: parent ki supply plus parent ke apne upar wale gain aur us best child branch me se behtar jo ye child nahi hai, minus raaste ka kharcha. 0 se chhote gains chhod do. Jawab supply plus dono dishaon me se bada gain hai.

## Code likho

Input padho, `bestOutings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:best-one-way-outing-from-each-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: parent ki best branch usi child ko dena jisne wo banayi. Walk usi raaste par wapas mud jaati.

**Har root ka jawab chahiye to neeche se aane wala aur upar se aane wala dono jodo.**
