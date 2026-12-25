## Samasya

**Footpaths aur rope slides se har station par sabse jaldi pahunchne ka time nikalo.**

```text
Input      Output
5          0 2 3 6 10
2 10 5 5
-1 1 3 3
3 5 3 3
4 2 1 1
-1 1 5 5
```

Station 2 ek walk door hai, minute 2. Uski slide station 3 par minute 3 par utarti hai, aur aage paidal 6 aur 10.

## Samasya samjho

- Footpath dono taraf chalta hai; slide sirf apne station se apni range me.
- Ek ride me tum ek hi landing station chunte ho.
- Jin stations tak nahi pahunch sakte unhe `-1` milta hai.

> **Note:** Slide sasti ya mehngi apne shuru wale station se hai, isliye pehle pahuncha station pehli landing de, ye zaroori nahi.

## Hal tak pahuncho

### Example 1: baad wali par behtar slide

Station 1 ki slide 100 minute me station 4 par jaati hai. 1 minute ka footpath station 2 tak jata hai, jiski 1 minute ki slide bhi station 4 par utarti hai. Station 1 pehle milta hai, par station 4 ko minute 2 milta hai, 100 nahi.

**Kyun ye example?** Isse dikhta hai ki station milte hi uski range pakki nahi karni.

### Brute force

Har footpath aur har slide ke har target ko relax karte raho jab tak kuch na badle. 20000 stations aur chaudi ranges par ek round hi 400 million steps hai.

### Optimal

Events ki ek hi queue minute ke order me rakho. Arrival event matlab paidal kisi station me aana. Slide event ki key (uske station ka time) + cost hai, matlab uski range ka har station tab wahan ho sakta hai. Jab sabse chhota event nikalta hai to usse pehle wala koi event bacha nahi, to wo jitne khule stations chhuta hai sab final hain. Unhe DSU jaise next pointer se line se hata do, taaki koi baad wali slide unhe na dekhe. Har station ek baar pakka hota hai aur teen events daalta hai.

## Code likho

Input padho, `arrivalTimes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:valley-flying-fox-lands-anywhe-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: slide wale station par pahunchte hi range ko times de kar un stations ko hata dena. Baad ki slide ya footpath tez ho sakta tha.

**Queue ko landing time se order karo, tab kisi node ko chhoone wali pehli range hi uski sabse achhi hai.**
