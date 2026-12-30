## Samasya

**Agli bus ka number hamesha dikhao, jo sabse achha source ho usse, aur ek mark ke saath jo bataye ki wo kaunsa tha.**

```text
Input               Output
9                   mandi 7 fresh 1
10 60 20            mandi 7 fresh 0
mandi=15 thana=12   mandi 7 stale 1
0 mandi 7           thana 12 default 0
10 mandi 6          thana 5 fresh 1
11 mandi x          mandi 7 stale 1
15 thana 4          mandi 15 default 0
31 thana 5
60 mandi x
61 mandi 3
```

`mandi` 0 par poocha jaata hai aur copy 10 tak kaam aati hai. 11 par call fail hoti hai, isliye second 60 tak purani copy dikhti hai aur uske baad timetable.

## Samasya samjho

- Board ke paas har haal me dikhane ko kuch hai, kyunki aakhri step fail nahi ho sakta.
- Mark jawab ka hissa hai. Jo number fresh nahi, uske saath board "lagbhag" likh sakta hai.
- Pause service ka hai, kisi stop ka nahi: wo bimaar hai to sabke liye bimaar hai.

> **Note:** Copy pehle step ke liye purani ho kar bhi teesre ke liye theek ho sakti hai.

## Hal tak pahuncho

### Example 1: lagataar failures aur purani hoti copy

`fresh` 2, `stale` 6, `pause` 3 lo. Copy 9 kehti hai, 0 par li gayi. 4 par call fail: 9, `stale`. 6 par pause chal raha hai aur copy 6 seconds purani hai: 9, `stale`, koi call nahi. 7 par call phir hoti hai aur fail hoti hai; copy ab 7 seconds purani hai, isliye timetable bolta hai.

**Kyun ye example?** Copy baar baar dikhne par bhi purani hoti gayi. Isi se board sahi samay par aakhri step tak pahunchta hai.

### Brute force

Saari calls ki list rakho aur har baar use khojo. 3000 baar dekhne par list 3000 tak baar padhi jaati hai.

### Optimal

Har stop ke liye ek pair rakho, minutes aur unke liye jaane ka second, aur poore board ke liye ek number, aakhri failure ka second. Phir steps apne kram me likho. Copy sirf achhi call ke baad wali line likhe, aur failure sirf kharab call ke baad wali line.

## Code likho

Ek `Board` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per look hai aur extra space O(stops) hai.

Aam galti: Jo lautao wahi save kar dena. Har jawab ko ek hi "save" line se guzaarna saaf dikhta hai, par tab purane number ko nayi tareekh mil jaati hai aur andaaza sach ban jaata hai.

**Neeche utarna tabhi imaandaar hai jab har step apna naam bataye aur copy ko utna hi purana rehne de jitni wo hai.**
