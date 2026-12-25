## Samasya

**1, 2 ya 3 size ke burns ke aise sequences gino jinka jod n ho aur do padosi barabar na hon.**

```text
Input   Output
4       3
```

Height 4 ke liye allowed sequences 1 3, 3 1 aur 1 2 1 hain, to jawab 3 hai.

## Samasya samjho

- Sequence me order matter karta hai: 1 3 aur 3 1 do alag sequences hain.
- Burns ka jod theek `n` hona chahiye.
- Badi ginti modulo `1000000007` me print hoti hai.

> **Note:** Niyam sirf saath wale do burns ko dekhta hai. Koi size baad me wapas aa sakta hai, jaise 1 2 1 me.

## Hal tak pahuncho

### Example 1: paanch metre ki height

Height 5 ke liye allowed sequences 2 3, 3 2 aur 1 3 1 hain. 2 1 2 ka jod bhi 5 hai. Yaani kul 4. 1 1 3 ya 3 1 1 jaise sequences mana hain kyunki do barabar size saath aa jaate hain.

**Kyun ye example?** Isme wo sequences dikhte hain jinme size gap ke baad repeat hota hai, aur wo jo saath-saath repeat ki wajah se mana hain.

### Brute force

Har sequence ko burn-dar-burn banao aur abhi use hua size dobara mat lo. Sequences exponential badhte hain, to 100000 height par ye kabhi khatam nahi hoga.

### Optimal

Agla chunav ateet ki sirf ek baat par nirbhar hai, aakhri size par. Isliye har height ke liye teen counts rakho: 1, 2 aur 3 par khatam hone wale. Height h par size s se khatam karne ke liye height h minus s ke wo sequences lo jo baaki do sizes par khatam hote hain. Poori height ke barabar ek akela burn bhi ek baar ginta hai. Height n par teeno counts jodo.

## Code likho

Input padho, `countDescents` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lander-descent-never-repeat-th-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: har height par sirf ek count rakhna. Tab pata nahi chalta ki aakhri size kya tha, aur repeat ghus jaate hain.

**Jab niyam padosiyon ko jodta hai, to aakhri chunav ko state me daalo.**
