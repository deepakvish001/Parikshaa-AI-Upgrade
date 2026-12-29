## Samasya

**Har text ke liye batao ki ghadi ke minute mein jagah thi ya nahi, aur kinhi 60 seconds mein kitni bheed hui.**

```text
Input                                    Output
1                                        {"rush": 2, "waits": [0, 0, 40, 0]}
{"limit": 2, "times": [3, 10, 20, 65]}
```

Pehla minute second 3 aur 10 leta hai aur 20 ko refuse karta hai, jo 40 second rukta hai. 60 seconds mein sabse zyada 2 texts accept hue.

## Samasya samjho

- Minute ghadi ka hai. Wo clerk ke pehle text se shuru nahi hota.
- Refuse hue texts operator tak nahi pahunchte, isliye `rush` unhe nahi ginta.
- Refuse hue text ka wait kabhi `0` nahi hota: second 120 par wo poora ek minute hai.

> **Note:** Isi wajah se ghadi ke minute wali service aksar har second ki ek chhoti limit bhi rakhti hai.

## Hal tak pahuncho

### Example 1: matdaan se pehle ki shaam

Limit 2, texts 58, 59, 59, 60, 61 par. 58 wala minute 58 aur 59 leta hai aur doosre 59 ko 1 ke wait ke saath refuse karta hai. Naya minute 60 aur 61 leta hai. Second 58 se 61 mein chaar texts nikle.

**Kyun ye example?** Isme dono shikayatein hain: ek refusal jo bina wajah lagta hai, aur limit se dugni bheed.

### Brute force

Har text ke liye uske minute ke saare accept hue texts phir se gino, aur har accept hue text ke liye 60 second ke andar aane wale gino. Jawab sahi hai, par 2000 texts par laakhon comparisons hote hain.

### Optimal

Ek baar chalo. `now // 60` minute ka naam hai; wo badle to ginti 0 se. Accept hue seconds list mein daalo aur pointer ko un sab ke aage le jao jo 60 ya zyada second purane hain. Pointer se ant tak jo bacha, wahi abhi ki bheed hai, aur sabse badi bheed rush hai.

## Code likho

Input padho, `explain` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per case hai aur extra space O(n) hai.

Aam galti: 60 seconds ko pehle text se shuru karna. Phir clerk ke log mein aise refusal dikhte hain jo service ne kiye hi nahi.

**Kisi ko limit samjhane se pehle poocho ki minute shuru kahan se hota hai.**
