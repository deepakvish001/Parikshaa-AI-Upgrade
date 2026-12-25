## Samasya

**Aise stones chuno jinka weight theek target ho aur total strength sabse badi ho.**

```text
Input    Output
3 21     51
6 7 4
5 16 2
7 17 3
```

Greedy 5, 5 aur 7 kg leta hai aur 4 kg baaki rehta hai. Dono halke stones ko 7 kg ke do se badalne par weight theek ho jaata hai, strength 51.

## Samasya samjho

- Weight exact hona chahiye: halka chunaav bekaar hai.
- `stock` itna ho sakta hai jitna koi use na kar sake.
- Jawab `-1` ka matlab hai ki koi chunaav fit nahi hota, ye nahi ki strength kam hai.

> **Note:** Target bahut bada hai lekin stones halke hain. Kuch to sirf stones par depend karna chahiye.

## Hal tak pahuncho

### Example 1: dus aur nau

10 kg ke stones strength 100 ke aur 9 kg ke strength 1 ke lo, dono bahut saare, target 38. Greedy teen dus leta hai, 8 kg baaki. Har dus jo nau ke liye jaata hai 1 kg ghatata hai, to do dus rehte hain aur do nau aate hain: 20 + 18 = 38. Strength 202 hai.

**Kyun ye example?** Exact weight un stones ko bhi nikaal sakta hai jo perfect lagte the.

### Brute force

Saare weights ki table me 10^12 cells hain.

### Optimal

Greedy chunaav ko ek best chunaav se milao. Jode aur nikale stones ko aise lagao ki chalta farak `-W` aur `W` ke beech rahe: positive na ho to jodo, warna nikaalo. Agar koi value do baar aaye, to beech ke stones ka weight dono taraf barabar hai. Unhe wapas badlo: greedy stones per kilogram kam se kam utne strong hain, to kuch nahi khota. To `2W` se kam stones badalte hain, aur zyada se zyada `W²` kg nikalta hai. Pehle nikaalo, phir jodo, `W² + W` cells ki table me, har kind ke liye chalte maximum ke saath.

## Code likho

Input padho, `bestCounterweight` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:exact-counterweight-stones-run]]

Time complexity O(n · W²), W is the largest weight hai aur extra space O(W²) hai.

Aam galti: kind ke hisaab se chalte hue sirf `W` cells ki table lena. Chhota chalta farak mile-jule order me hi milta hai.

**Best jawab greedy ke paas ho to chhoti table kaafi hai.**
