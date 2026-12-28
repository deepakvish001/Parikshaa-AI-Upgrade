## Samasya

**Us program ki galtiyan dhoondho aur theek karo jo saade draws ke jodon ko diye gaye mean aur spread wale errors mein badalta hai.**

```text
Input               Output
2                   -1.665109222 -1.665109222
2 0.0 2.0           5.000000000 5.000000000 6.517427129
0.500000
0.625000
3 5.0 1.0
0.000000 0.900000
0.300000 0.125000
```

u = 0.5 par doori √(2 · 0.693147) = 1.177410 hai. 0.625 chakkar matlab 225 degree, jiska cosine aur sine dono -0.707107 hain. Isse do baar -0.832555 milta hai, aur sd 2 use double karta hai.

## Samasya samjho

- Pehla draw sirf doori tay karta hai, doosra sirf disha.
- Draw 0 ho sakta hai aur uska matlab centre hai.
- Mean bell ko khiskata hai; sd ko use nahi chhoona chahiye.

> **Note:** Bell curve ka chance formula simple functions se ulta nahi padha ja sakta. Aise do coordinates wale point ki doori ke liye padha ja sakta hai, isiliye draws jod mein aate hain.

## Hal tak pahuncho

### Example 1: teen galtiyan, teen lakshan

u = 0.36, v = 0.75, mean 10, sd 2 lo. Doori √(-2 log 0.64) = 0.945 hai. Teen chauthai chakkar neeche dikhata hai: x 0 hai aur y -0.945. Errors 10 aur 8.11 hain.

**Kyun ye example?** Yahan teeno galtiyan dikhti hain: y negative hona chahiye, doori 1.43 nahi hai, aur beech 10 par hi rehta hai.

### Brute force

Har doori ko range aadha karke dhoondho, ek jod par lagbhag 100 steps. Isme formula nahi chahiye, isliye theek kiye hue formula ki achhi jaanch hai.

### Optimal

Har lakshan ek line tak le jaata hai. Kabhi 0 se neeche nahi: `np.pi * v` aadha chakkar hai, isliye 2π lo. `inf`: u ka log 0 par toot jaata hai, aur plan 1 - u ka log maangta hai. Khisakta beech: mean aur error ke sum ko sd se multiply kiya tha, isliye pehle multiply karo, baad mein jodo.

## Code likho

Input padho, `rain_errors` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: 0 ki jagah chhota sa number rakh kar `inf` ko chhupana. Crash chala gaya par draw 0 ab bahut door girta hai.

**Wo kaaran theek karo jo plan batata hai, wo value nahi jo ajeeb dikhti hai.**
