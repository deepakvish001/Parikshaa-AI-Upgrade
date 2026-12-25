## Samasya

**Milana shuru karne ka sabse der wala minute nikaalo taaki ambulance ke nikalne se pehle har dose taiyaar ho.**

```text
Input   Output
3 20    9
3 2 4
1 8 5
```

Milane me har order me 9 minute lagte hain. Lambe rest wali doses pehle ho to aakhri dose start ke 11 minute baad taiyaar hoti hai, aur 20 minus 11 hai 9.

## Samasya samjho

- Sirf milane me pharmacist chahiye. Rakhna apne aap hota hai.
- Pehle nikaalo ki start se kaam ko kitne minute chahiye.
- Use `D` me se ghatao.

> **Note:** Jawab 0 ho sakta hai, jo -1 se alag hai.

## Hal tak pahuncho

### Example 1: do doses

Doses (mix 6, rest 2) aur (mix 2, rest 7) lo. Lamba rest pehle: doosri 9 par aur pehli 10 par taiyaar hoti hai. Ulta order: pehli 8 par aur doosri 15 par. To 10 minute kaafi hain, aur `D = 14` ho to wo minute 4 par shuru karti hai.

**Kyun ye example?** Kaun si dose jaldi milti hai, baat ye nahi hai. Uska lamba rest asli baat hai.

### Brute force

Saare order try karo aur best lo. Sahi hai, par 100000 doses ke order bahut zyada hain.

### Optimal

Do padosi doses A phir B dekho, jahan B ka rest lamba hai. Dono ka milana dono order me ek hi pal par khatam hota hai, aur is order me B us pal plus apne lambe rest ke baad taiyaar hoti hai. Swap karo to B pehle taiyaar hoti hai, aur A us pal plus apne chhote rest par. Dono pehle wale time se der se nahi. Isliye lambe rest wali dose hamesha pehle. Sort karo, mix time ek ek jodo, sabse bada ready time rakho, aur use `D` me se ghatao.

## Code likho

Input padho, `latestStart` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:doses-before-ambulance-leaves-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: mix plus rest se sort karna. Mix time har order me sabko dena padta hai, isliye wo tay nahi karta ki pehle kaun jaaye.

**Order dhoondhne ke liye do padosi swap karo, uske baad hi sort likho.**
