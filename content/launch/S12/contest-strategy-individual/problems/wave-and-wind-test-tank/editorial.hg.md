## Samasya

**Machine levels aur filings chuno taaki T minute me sabse zyada autopilots tootein.**

```text
Input    Output
4 2 20   3
3 9
8 2
5 5
12 12
```

Levels 6 aur 3 teen autopilots todte hain, aur 9 + 6, 20 ke andar hai.

## Samasya samjho

- Todne ke liye ek hi side kaafi hai.
- Machine ka time ek baar lagta hai, filing ka har autopilot par.
- Level limit se upar hona chahiye, barabar nahi.

> **Note:** Agar K autopilots mumkin hain to K − 1 bhi mumkin hain.

## Hal tak pahuncho

### Example 1: do ulte autopilots

Limits (1, 9) aur (9, 1) lo, h = 1. Ek machine se dono todne me level 10 lagta hai. Dono machines se levels 2 aur 2 me 4 lagte hain, aur do filings se 6.

**Kyun ye example?** Isse dikhta hai ki dono machines milana akeli se kaafi sasta ho sakta hai.

### Brute force

Levels ki har jodi try karke gino. 50000 autopilots par arbon jodiyaan hain.

### Optimal

K par binary search karo. Kisi K ke liye sirf X = 0 ya koi wave limit plus one matter karta hai. Autopilots ko sabse badi wave limit se neeche dekho. X par jo pehle dekhe gaye wo lehron se bach jaate hain; agar `need = K − (n − survivors)` positive hai, to Y unme need-vi sabse chhoti wind limit plus one hai. Har step ek survivor jodta hai aur need ek badhata hai, to do heaps ise rakhte hain. `X + Y + h·K` ko T se compare karo.

## Code likho

Input padho, `mostHacks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:wave-and-wind-test-tank-run]]

Time complexity O(n log n log n) hai aur extra space O(n) hai.

Aam galti: har autopilot ko akele uski weak side se dekhna. Levels shared hain, to choices judi hui hain.

**Ginti fix karo, phir ek level sweep karo aur doosre ko k-th smallest ki tarah rakho.**
