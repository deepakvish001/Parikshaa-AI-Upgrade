## Samasya

**Wo takhte likho jo w chaudai ki har filling me hain.**

```text
Input     Output
4 9       1
3 6 2 1   2
```

9 sirf 3 + 6 aur 6 + 2 + 1 se banta hai. 6 wala takhta dono me hai, to wahi akela needed hai.

## Samasya samjho

- Takhta needed hai jab baaki se w na ban sake.
- w kisi se nahi banta to jawab -1 hai, khaali list nahi.
- Barabar chaudai wale takhte alag hain.

> **Note:** Ek takhta hatane par ek hissa usse pehle ka aur ek baad ka bachta hai.

## Hal tak pahuncho

### Example 1: baaki ke beech do barabar takhte

Takhte 5, 2, 2 aur w = 7 lo. Fillings 5 + 2 hain, 2 wale kisi bhi takhte ke saath. Takhta 1 needed hai. 2 wala koi nahi, kyunki doosra uski jagah le sakta hai.

**Kyun ye example?** Barabar takhte ek doosre ki jagah le lete hain, jo sirf chaudai wala niyam miss kar deta.

### Brute force

Har takhte ko hata kar subset sum dobara chalao. Ye 200000 bits par 2000 guna 2000 pass hain.

### Optimal

Har prefix ke totals store karo. Peeche chalte hue aisa bitset rakho jisme bit s matlab baad wale takhte w - s bana sakte hain; shuru me sirf bit w, aur har chaudai se neeche shift karke OR karo. Takhta i theek tab needed hai jab prefix aur suffix bitsets me koi common bit na ho.

## Code likho

Input padho, `neededPlanks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:planks-every-exact-signboard-n-run]]

Time complexity O(n · w / 64) hai aur extra space O(n · w / 64) hai.

Aam galti: har taraf ko akele check karna. Filling aksar dono taraf se takhte leti hai.

**Ek item ke bina matlab prefix plus suffix, aur unka match ek AND hai.**
