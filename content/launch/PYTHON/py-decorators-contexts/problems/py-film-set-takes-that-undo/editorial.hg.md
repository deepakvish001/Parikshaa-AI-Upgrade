## Samasya

**Kaunsa context manager safal take ke badlav rakhta hai aur exception par sab wapas leta hai?**

```text
Input           Output
7               undo night
put lamp red    see lamp 1 red
soft night      lamp red
put lamp blue   total 1
put cape silk
cut
end
see lamp
```

Sample 1 mein soft take `night` cut hota hai, to lamp list sirf `red` par lautti hai aur naya cape box hat jaata hai.

## Samasya samjho

- Fail hua take apne shuru ki haalat wapas laata hai, scene ke shuru ki nahi.
- Soft take exception rok leta hai; hard take use apne aas paas wale take ko deta hai.

> **Note:** values lists hain, aur lists apni jagah par badal sakti hain.

## Hal tak pahuncho

### Example 1: andar ka rakha hua take jo baad mein undo ho

Box `sword` mein `x` hai. Hard `a` kholo, phir soft `b`, `y` daalo, `b` band: wo rakha gaya, to box `x y` hai. Phir `a` ke andar `cut`. Take `a` apni copy wapas daalta hai, jo `x` hai. Rakha hua `y` chala gaya aur exception bahar jaati hai, to program `lost` log karta hai.

**Kyun ye example?** andar ka rakhna utna hi pakka hai jitne uske bahar wale takes.

### Brute force

Jo badlav ab bhi gine jaate hain unki list rakho aur props chahiye to shuru se dobara chalao. Sahi hai, par har baar dekhne ka kharcha pichhle saare badlav jitna hai.

### Optimal

`__enter__` dict aur har list ki copy banata hai. Har `Take` object ki apni copy hai, isliye nesting apne aap chalti hai: Python `__exit__` andar se bahar ki taraf bulata hai. Exception par original object ko `clear` aur `update` karo, `undo` log karo, aur `soft` return karo. Safalta par False aur `keep`.

## Code likho

Ek `Take` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * size of the props) hai aur extra space O(depth * size of the props) hai.

Aam galti: `dict(props)` boxes copy karta hai par lists nahi, isliye joda hua item undo ke baad bhi bacha rehta hai.

**Snapshot utna hi achha hai jitni gehri uski copy.**
