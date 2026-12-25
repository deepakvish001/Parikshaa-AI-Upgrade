## Samasya

**Chhote aur bade speaker aise khareedo ki tree ke har kamre me sunai de, sabse kam paise me.**

```text
Input       Output
5           6
9 3 9 3 9
9 9 7 9 9
1 2
2 3
3 4
4 5
```

Paanch kamron ki line me kamre 2 aur 4 ke do chhote speaker 6 ke hain, jo 7 wale ek bade speaker se behtar hai.

## Samasya samjho

- Chhota speaker 1 corridor tak, bada 2 corridor tak pahunchta hai.
- Har kamre ke daam alag hain, to koi tay niyam nahi batata ki kahan khareedna hai.
- Kisi kamre ko neeche se, upar se ya bagal ki branch se sunai de sakta hai.

> **Note:** Ek branch ka speaker common parent se hokar doosri branch ke chup kamre tak pahunch sakta hai.

## Hal tak pahuncho

### Example 1: side me ek bada speaker

Teen padosiyon wala ek beech ka kamra lo, jahan sirf ek padosi ka bada speaker sasta hai. Wahan se wo beech ke kamre tak 1 kadam me aur baaki dono padosiyon tak 2 kadam me pahunchta hai. To ek speaker kaafi hai, aur beech ka kamra kuch nahi khareedta.

**Kyun ye example?** Isse dikhta hai ki madad bachche se aa sakti hai, upar ja kar phir neeche utar sakti hai.

### Brute force

Har kamre me kuch nahi, chhota ya bada try karo aur poora hostel check karo. Ye 3^n chunav hain.

### Optimal

Tree ko kamre 1 se root karo. Poore hue kamre ke neeche se bahar walon ke liye sirf paanch haalat matter karti hain. Awaaz uske 2 upar tak jaati hai, ya 1 upar tak, ya sab ne sun liya par bahar kuch nahi jaata. Ya ye kamra chup hai, ya iske ek level neeche koi kamra chup hai. Bada speaker bachche ki koi bhi haalat leta hai. Chhota speaker, ya bade speaker wala bachcha, 1 ki pahunch deta hai, aur tab koi bachcha sabse gehri chup haalat me nahi ho sakta. Sab ne suna ke liye ek bachcha 1 upar tak pahunchne wala chahiye aur koi chup bachcha nahi. Har "kam se kam ek bachcha" wala niyam do chalte numbers se sambhalta hai, aise bachche ke bina aur saath. Root par kuch chup nahi rehna chahiye.

## Code likho

Input padho, `cheapestSpeakers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:hostel-announcement-speakers-t-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: ye maan lena ki chup bachche ko sirf uska parent hi sunwa sakta hai.

**Tree covering me state batati hai ki madad kitni door tak bahar jaati hai, ya abhi kitni paas tak aani chahiye.**
