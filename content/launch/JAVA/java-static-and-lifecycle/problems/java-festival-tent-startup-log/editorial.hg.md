## Samasya

**Kaunsi do classes Java ke loading aur banane ka asli order print karti hain?**

```text
Input    Output
3        load Tent
made     made 0
tent     block Tent
shared   show 1
         end Tent 1
         shared 1
```

Sample 1 mein sirf `Tent` ki zaroorat padti hai. Field `made` `Tent` ka hai, chahe use `LightTent` ke naam se bulao.

## Samasya samjho

- Static blocks ek hi baar chalte hain, jab class pehli baar chahiye.
- Har `new` instance block dobara chalata hai.

> **Note:** literal se likha `static final` number compiler caller mein copy kar deta hai.

## Hal tak pahuncho

### Example 1: sabse pehle light tent

Naye start par `light 3` chalao. `Tent` load hota hai, phir `LightTent`. `Tent` ka block chalta hai aur uska constructor `show()` call karta hai, jo child wala version hai: `show 1 0 4 0`. `end Tent 1` ke baad child ke fields order mein bharte hain, isliye `tie` print hota hai, phir block, phir `3` wali constructor line.

**Kyun ye example?** isse override aur khaali fields dono ek saath dikhte hain.

### Brute force

Loaded classes ke flags aur fix zero ke saath log khud print karo. Ho sakta hai, par har khaas rule haath se yaad rakhna padta hai.

### Optimal

Cheezein jaisi likhi hain waisi declare karo. Java pehle parent load karta hai, phir child, phir object ka parent wala hissa chalata hai, aur tabhi child ke field values aur instance block likhne ke order mein, phir child ka baaki constructor. `final int hooks = 4` jaisa constant har jagah literal 4 padha jaata hai.

## Code likho

Ek `LightTent` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: ye sochna ki parent constructor ke andar `show()` asli `bulbs` aur `ropes` print karega.

**Asli code mein constructor se override hone wale methods mat call karo.**
