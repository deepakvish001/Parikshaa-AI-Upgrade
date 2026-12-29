## Samasya

**Nodes kiraye par lo aur sabse garam pages ko copies do, taaki koi node overload na ho aur har page phir bhi samay par sahi ho sake.**

```text
Input
2
{"pages": [[101, 3000, 20], [206, 900, 20], [309, 700, 20], [410, 500, 20]], "node_rps": 2000, "node_mb": 60, "write_ms": 10, "fresh_ms": 35, "node_price": 50, "copy_price": 8, "budget": 310}
{"pages": [[101, 3000, 20], [206, 900, 20], [309, 700, 20], [410, 500, 20]], "node_rps": 2000, "node_mb": 60, "write_ms": 10, "fresh_ms": 15, "node_price": 50, "copy_price": 8, "budget": 900}

Output
{"nodes": 5, "hot": 2, "copies": 3}
load:ok memory:ok fresh:ok cost:ok
null
no design
```

Page 101 par ek node ki hadd se dugne reads hain. 3 copies use har node par 1000 tak laati hain, aur wahan page 206 bhi saath me aa jaata hai.

## Samasya samjho

- Zyada nodes pages ko phailate hain, par ek page apne node par poora hi rehta hai.
- Yahan copy ke teen daam hain: paisa, doosre node par memory, aur correction me ek aur write.
- `n` badalne par `id % n` har page ko naya ghar deta hai, isliye bade cluster me do garam pages phir mil sakte hain.

> **Note:** List ke pehle `hot` pages hi sabse garam hain, kyunki list reads ke hisaab se sorted hai.

## Hal tak pahuncho

### Example 1: ek node par do garam pages

Pages 6 aur 9 par 700 reads hain, har ek par, aur ek node 750 le sakta hai. 3 nodes ho to dono node 0 par hain: 1400, bahut zyada. 2 nodes ho to wo nodes 0 aur 1 par hain, aur dono tikte hain.

**Kyun ye example?** Chhota cluster tikta hai aur bada nahi. "Shaant hone tak nodes jodte jao" wala niyam ise sirf kismat se pakadta hai.

### Brute force

Saare design chalao: nodes ki 24, copies ki 12 aur hot pages ki 31 tak ginti milkar ek case ke lagbhag 7000 design banati hain, aur har baar saare pages par chalna padta hai.

### Optimal

Pehle zarooraton se range kaato. `fresh_ms // write_ms` ek page ki sabse zyada copies batata hai, uske aage ka design chalane layak nahi. Saare reads ka jod batata hai ki kitne nodes kam hain. Budget nodes aur hot pages ke loop ko rokta hai, kyunki har kadam cost badhata hai. Jo bacha use simulator me chalao, aur pehla design jo tike wahi jawab hai.

## Code likho

Input padho, `plan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(nodes · copies · hot · pages) hai aur extra space O(nodes) hai.

Aam galti: Ausat load dekhna. Chaar nodes ka ausat 60% ho to bhi ek node 180% par ho sakta hai, aur wahi node hai jis par wo page hai jise aaj subah sab khol rahe hain.

**Nodes bahut si keys ko phailate hain, copies ek key ko.**
