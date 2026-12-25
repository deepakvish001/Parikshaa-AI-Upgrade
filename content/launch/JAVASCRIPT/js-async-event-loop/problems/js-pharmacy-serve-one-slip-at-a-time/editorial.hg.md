## Samasya

**Queue kaise serve karein jab har parchi ko pehli parchiyon ke baad bacha stock dikhna chahiye?**

```text
Input      Output
2 3        yes
crocin 5   no
ors 2      yes
crocin 3   stock: 2 0
crocin 3   open writes: 0
ors 2
```

Crocin 5 se shuru hota hai. Parchi ek 2 save karti hai. Parchi do 2 padhti hai aur use 3 chahiye, isliye refuse. Parchi teen ors ke 2 packets padhti hai aur dono le leti hai.

## Samasya samjho

- Ek parchi ek read hai aur serve hone par ek write.
- Aakhri strips kise milengi, ye queue ka order tay karta hai.
- `open writes: 0` matlab tumne har save ka wait kiya.

> **Note:** register nayi call ko purani call se pehle khatam kar sakta hai.

## Hal tak pahuncho

### Example 1: do parchiyan, ek strip

Stock 1 hai aur do parchiyan hain, har ek 1 maangti hai. Saath chalein to dono 1 padhti hain, dono 0 likhti hain aur dono yes bolti hain: pharmacy ne 1 mein se 2 strips de di. Loop mein pehli 1 padhti hai, 0 likhti hai aur serve hoti hai. Tab doosri padhti hai aur use 0 dikhta hai.

**Kyun ye example?** ye sabse chhota case hai jahan saath chalane se galat jawab aata hai.

### Brute force

Har parchi ko promise mein map karke `Promise.all` lagao. Saaf dikhta hai aur sab medicines alag hon to sahi bhi hai, par ek hi medicine ki parchiyan sab purani ginti padhti hain.

### Optimal

`for...of` lo, kyunki uske andar `await` loop ko sach mein rokta hai. Ginti padho, `>=` se compare karo, aur kaafi ho to aage badhne se pehle write ko await karo. `forEach` mat lo: wo apne callback ke promises ko ignore karta hai. Har medicine ki alag chain saath chal sakti hai, par ek seedha loop sahi aur simple hai.

## Code likho

Input padho, `serveQueue` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `store.write` ko bina `await` ke call karna; tab agla read ginti save hone se pehle chal sakta hai.

**Jo shared data pehle padha aur phir likha jaata hai, uske steps ek ek karke chalao.**
