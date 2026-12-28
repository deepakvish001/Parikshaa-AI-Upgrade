## Samasya

**Har robot ke har step ko aisi shabaashi do jo usi trip ke surprises ko milaye, aur delivery aur shift ki ghanti ko sahi sambhale.**

```text
Input         Output
1             0.5000000
4 1 0.5 0.5   -2.0000000
1             4.5000000
2             2.0000000
3             3.2500000
1
2
4
0
2
8
2
1 0 1 0
3 0 2 6
```

Row 1 deliver karti hai, isliye uske aage kuch nahi aur shabaashi -2 hai. Row 3 ghanti se khatam hoti hai, isliye jagah ki value 6 gini jaati hai aur tail nahi.

## Samasya samjho

- Ek column mein kai trips hoti hain, ek ke baad ek.
- `boot` sirf wahan maayne rakhta hai jahan ghanti bina delivery ke baji.
- `tail` sirf us trip ke liye hai jo aakhri row ke baad bhi chal rahi hai.

> **Note:** `lam` 0 ho to shabaashi sirf surprise hai, shaant par critic jitni hi galat. `lam` 1 ho to wo poori kamaai minus value hai: average mein sahi, par uchhalti hui.

## Hal tak pahuncho

### Example 1: do steps ke baad ghanti

gamma 1, lam 0.5, saari values 0. Rewards 2 aur 4, phir ghanti ek jagah par jiski keemat 6 hai, phir 100 wali nayi trip. Surprises 2 aur 4 + 6 = 10 hain. Shabaashi 10, phir 2 + 0.5 · 10 = 7. 100 kisi ko nahi chhoota.

**Kyun ye example?** Isme dono rules ek saath chahiye: value gini jaati hai, agli row nahi.

### Brute force

Har cell se uski trip ke ant tak chalo. 1,000 steps ki trip mein har robot ke liye 500,000 steps lagte hain, jo plain Python mein dheema hai.

### Optimal

Do sawaal alag rakho. Table `follows` mein agli row ki value hai, aakhri row ke neeche `tail`, ghanti par `boot` aur sabse ant mein delivery par 0. Doosri table mein `gamma · lam` hai, ya jahan koi bhi trip khatam ho wahan 0. Surprises array ki ek line hain. Aakhri row se upar rows ka ek loop saare robots ki shabaashi saath le jaata hai.

## Code likho

Input padho, `blend` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(T N) hai aur extra space O(T N) hai.

Aam galti: Dono ant ko ek hi flag se sambhalna. Tab ya to ghanti delivery jaisi dikhti hai aur achhi jagah kharab lagti hai, ya agli trip ki shabaashi andar aa jaati hai.

**Har ant par do baar poochho: aage kya hai, aur kya shabaashi peeche aati hai?**
