## Samasya

**Ek input par chaar branches saath saath chalao, unhe channel se jodo, aur jude hue output ka gradient input tak wapas lao.**

```text
Input             Output
1                 2 6
1 1 1 2 1 1 1 1   0 1
1 3               3 0
2                 3 3
0 0 0             3 6
1 0 -1
0 0 0
0 0 0 0 0
0 0 0 0 0
1 0 0 1 0
0 0 0 0 0
0 0 0 0 0
1
1 1
5 1
1 4
2 1
```

Number 3 pooling branch ki dono windows jeetta hai, isliye uski jagah akeli us branch se 2 + 1 jama karti hai.

## Samasya samjho

- Saath rakhne mein kuch sum nahi hota: har output channel theek ek branch ka hai.
- Input chaar baar padha jaata hai, isliye uska gradient chaar hisson ka sum hai.
- Pooling window border par kat jaati hai; kernels ko wahan zeros dikhte hain.

> **Note:** 0 par aakhri kaatna saath rakhne ke baad ho ya pehle, result wahi hai, kyunki wo har number par akele kaam karta hai.

## Hal tak pahuncho

### Example 1: teen dots ka scan

x = 1, 4, 4. Weight 1 wali pooling branch 4, 4, 4 deti hai. g = 1, 2, 3 ke saath pehli window (1, 4) beech ke dot ko 1 bhejti hai. Agli window mein 4 do baar hai; pehla jeetta hai, isliye 2 bhi beech ko jaata hai. Aakhri window (4, 4) beech ko 3 bhejti hai. Gradient 0, 6, 0 hai.

**Kyun ye example?** Isme do windows mein tie hai, jahan niyam tay karta hai ki gradient kise milega.

### Brute force

Har output number loops se nikaalo aur uska gradient har lage hue input ko bhejo. Sabse bade case mein har taraf lagbhag 43 million products chahiye.

### Optimal

Raw results ko jodo aur kaato. Jahan output 0 hai wahan g ko 0 karo aur channel borders par baanto. Kernel branch mein input jagah q ko output jagah q − d ne weight K[d] ke saath liya tha; ye ulte kernel ka slide hai, jisme input aur output channels badal jaate hain. Pooling ke liye scan ki nau khiski hui copies compare karo, pehla jeetne wala yaad rakho, aur har gradient ko uske khiskav par wapas jodo. Phir chaaron hisse jodo.

## Code likho

Input padho, `four_eyes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(N C H W (A + 9 B + 25 D + E)) hai, poore arrays ke sums ke roop mein, aur extra space O(9 N C H W + size of the output) hai.

Aam galti: Pooling branch mein zeros ki padding lagana. Jahan saare numbers negative hain, wahan khaali border jeet jaata hai aur gradient gayab ho jaata hai.

**Jo jaate samay saath rakha gaya wo wapas aate samay bant jaata hai, aur jo saanjha hai wo judta hai.**
