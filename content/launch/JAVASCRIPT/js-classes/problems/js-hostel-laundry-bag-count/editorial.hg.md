## Samasya

**Kaunsi class har student ko aisa bag deti hai jo apna naam aur kapdon ki ginti khud rakhta hai?**

```text
Input        Output
2 4          5
ravi meena   2
add 1 5      no 5
add 2 2      ravi 5
take 1 7
show 1
```

Ravi ke bag mein 5 hain aur Meena ke mein 2, kyunki har object ka apna `clothes` hai. Ravi ke bag se 7 maangna 5 se zyada hai, isliye jawab `no` hai aur ginti 5 hi rehti hai.

## Samasya samjho

- `owner` aur `clothes` fields hain jinhe program seedha padhta hai, isliye naam wahi hone chahiye.
- Mana kiya gaya `takeOut` kuch nahi badalta.

> **Note:** do students ka naam ek ho sakta hai, phir bhi unke bags alag objects hain.

## Hal tak pahuncho

### Example 1: do bags saath saath

asha aur kabir ke bags banao. Dono mein `clothes` 0 se shuru hota hai. asha ke bag par `add(3)` se uske 3 ho jaate hain aur kabir ke 0 rehte hain. kabir par `add(8)` se uske 8. asha ke bag par `takeOut(4)` `false` deta hai, aur `takeOut(3)` `true` dekar 0 chhodta hai.

**Kyun ye example?** isse dikhta hai ki method sirf dot se pehle wale object ko badalta hai.

### Brute force

Naamon ki ek array aur gintiyon ki doosri array rakho aur index se badlo. Chalta hai, par dono arrays ka taalmel bigad sakta hai, aur program ki har jagah ko unki banawat pata honi chahiye.

### Optimal

Class mein dono fields declare karo. Constructor owner rakhta hai, aur `clothes = 0` har naye object ke liye chalta hai, isliye har bag ka counter alag hai. Method ke andar `this` wahi bag hai jis par method call hua. `takeOut` pehle check karta hai aur baad mein badalta hai, isliye mana ki gayi request bag ko waisa hi chhodti hai.

## Code likho

Ek `LaundryBag` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(n) hai.

Aam galti: ginti ko class ke bahar ek variable mein rakhna, jise phir saare bags share karte hain.

**Jo data ek object ka hai wo usi object ke field mein rahe.**
