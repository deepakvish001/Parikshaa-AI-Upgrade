## Samasya

**Har customer ka account uska apna rakho, pehli line se aakhri bill tak.**

```text
Input
1
{"welcome": [["crate deposit", 1, 20000]], "events": [["open", "Tea stall"], ["add", "Tea stall", "bun", 40, 800], ["pay", "Tea stall", 10000], ["add", "Tea stall", "bun", 10, 800]]}

Output
[{"due": 50000, "lines": [["crate deposit", 1, 20000], ["bun", 50, 800]], "paid": 10000, "total": 60000, "who": "Tea stall"}]
```

Ek hi customer hai, isliye list sabki ek ho tab bhi fark nahi padta: 50 bun, deposit, kul 60000. Isiliye chain ke apne test mein kuch nahi mila.

## Samasya samjho

- Account apni welcome lines se shuru hota hai, jinhe wo badal sakta hai.
- Bill kisi ko diya hua kaagaz hai: baad ke events use nahi chhoo sakte.
- Bill ke baad wahi customer naye sire se shuru karta hai.

> **Note:** "Payments sahi, lines galat" bahut kuch kehta hai. `paid` ki jagah har baar naya number aata hai; `lines` ek hi object hai jo wahin ka wahin badalta hai.

## Hal tak pahuncho

### Example 1: do crates

Kiosk aur school khulte hain, dono ke paas 1 crate. School 3 maangta hai. Dono accounts mein wahi line ho to kiosk ke paas bhi ab 3 hain. Apni line ho to uske paas ab bhi 1 hai.

**Kyun ye example?** Yahan koi line judi nahi, isliye sirf nayi list se kaam nahi banta: uske andar ki line bhi nayi honi chahiye.

### Brute force

Sirf events rakho, aur har bill ke liye is customer ke pichhle bill ke baad ke saare events padho. Kuch share nahi hota, kyunki kuch rakha hi nahi, par har bill poora mahina phir padhta hai.

### Optimal

Wahi ek jagah theek karo jahan account shuru hota hai. `open` nayi list banata hai aur usme har welcome line ke liye naya dict. `bill` `open` ko call karta hai, isliye purani list sirf bill ki reh jaati hai. Baaki methods pehle se sahi the.

## Code likho

Ek `Accounts` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(e · m) per month, for accounts of at most m lines hai aur extra space O(a · m), for a accounts hai.

Aam galti: Sirf list copy karna. Croissant tapri ke bill se chale jaate hain, aur jo pehla hotel apne crates ki ginti badalta hai, wo sabki badal deta hai.

**Jo bhi badal sakta hai use copy karo, aakhri level tak.**
