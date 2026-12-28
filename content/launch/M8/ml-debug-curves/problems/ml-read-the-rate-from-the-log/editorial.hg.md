## Samasya

**Us tool ko theek karo jo log ke weights aur gradients se run ka learning rate aur momentum padhta hai.**

```text
Input   Output
1       0.10000000 0.50000000
3 1
1
0.8
0.3
0.25
2
4
-2
```

Teeno moves rate 0.1 aur momentum 0.5 se nikalti hain, isliye misfit wahan zero hai aur kahin aur nahi.

## Samasya samjho

- `W` mein `G` se ek row zyada hai: step weights ki do rows ke beech hota hai.
- Har step ka har weight ek equation deta hai, dono unknown wahi rehte hain.
- Pehla step bhi ginta hai, purani move zero ke saath.

> **Note:** Velocity log mein nahi hoti, par zaroorat bhi nahi: purani move hi purani velocity guna minus rate hai.

## Hal tak pahuncho

### Example 1: do step ka log

Ek weight 0, -1, -2.5 chalta hai aur gradients 2 aur 2 hain. Pehla step rate 1/2 = 0.5 deta hai. Doosra kehta hai 1.5 = mu · 1 + 0.5 · 2, isliye mu 0.5 hai.

**Kyun ye example?** Pehle step ke bina do unknown ke liye ek hi equation bachti hai, aur solver ek line par koi bhi pair chun sakta hai.

### Brute force

Bahut saare pairs try karo aur har ek ka misfit nikaalo. Baareek grid par log ke laakhon chakkar lagte hain aur jawab phir bhi exact nahi hota.

### Optimal

Rule ko sirf moves mein likho: har move purani move guna momentum, minus uska apna gradient guna rate hai. Ye dono unknown mein linear hai. Gradients (minus ke saath) ek column mein rakho, purani moves doosre mein, pehli se pehle zero, aur least squares ko pair dhoondne do.

## Code likho

Input padho, `read_run` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(T · m) hai aur extra space O(T · m) hai.

Aam galti: Rows kaatne ke baad jagah dekh kar jodna: pehli move kati to gradients ki pehli row katni chahiye, aakhri nahi.

**Fit par bharosa karne se pehle ek equation haath se likho aur dekho usmein kiske numbers khade hain.**
