## Samasya

**Har naye letter ke baad wo alag phrases gino jo dono stations bhej chuke hain.**

```text
Input   Output
6       0
1 a     0
1 b     1
2 b     2
2 a     3
1 a     4
2 b
```

Teesre event ke baad dono texts me `b` hai, to ginti 1 hai. Aakhri event ke baad `aba` aur `bab` me `a`, `b`, `ab` aur `ba` common hain, to ginti 4 hai.

## Samasya samjho

- Dono texts alag-alag badhte hain, aur events mile-jule aate hain.
- Phrase ek hi baar ginta hai, chahe kitni bhi baar bheja gaya ho.
- Jawab kabhi kam nahi hota.

> **Note:** Phrase ek hi station ke text ke andar hona chahiye.

## Hal tak pahuncho

### Example 1: doosra station peeche se pakadta hai

Station 1 `c`, `a`, `t` bhejta hai. Phir station 2 `a` bhejta hai: ginti 1. Station 2 `t` bhejta hai: ab `t` aur `at` naye shared phrases hain, to ginti 3.

**Kyun ye example?** Ek letter ek saath kai phrases jod sakta hai, yaani us station ke text ke kai suffixes.

### Brute force

Har station ke saare phrases ka set rakho. 40000 length ke text me karib 800 million phrases hote hain, to memory aur time dono fail.

### Optimal

Dono texts ke liye ek suffix automaton banao aur har ek ka last state alag rakho. Transition pehle se ho to length sahi hone par target reuse karo, warna clone karo. Ek state me `len - len[link]` phrases hote hain jinhe same stations ne bheja hai. Station `x` ke letter `c` ke baad `x` se sune gaye naye phrases uske text ke suffixes hain, yaani link path ke states. Agar kisi state par `x` ka mark hai to uske upar ke sab par bhi hai, isliye wahin ruk jao. Har state ko har mark ek baar milta hai, to kul kaam linear hai. Clone us state ke marks leta hai jisse wo alag hua, aur split se total nahi badalta.

## Code likho

Input padho, `sharedCounts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-stations-shared-morse-phra-run]]

Time complexity O(26 · q) hai aur extra space O(26 · q) hai.

Aam galti: clone karte waqt marks bhool jana. Tab wahi phrases dobara gine jaate hain.

**Link tree me upar ki taraf closed marks, mark milne tak upar chal kar jode ja sakte hain.**
