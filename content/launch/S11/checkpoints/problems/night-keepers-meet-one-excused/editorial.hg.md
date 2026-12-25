## Samasya

**Har keeper range me ek ko chhutti do aur aisa spot chuno ki sabse lambi walk kam se kam ho.**

```text
Input     Output
6 4 4     2
1 2       0
2 3       2
3 4       1
4 5
3 6
1 5 6 2
1 3
1 2
1 4
2 4
```

Spots 1, 5 aur 6 ki dooriyan 4, 3 aur 3 hain. Spot 1 ya 5 ko chhutti do to doori 3 bachti hai, aur 3 ka aadha upar round karke 2 hai.

## Samasya samjho

- Raaste ek tree banate hain.
- Chhutti keeper ko milti hai, spot ko nahi: do keepers ek spot par ho sakte hain.
- Meeting spot koi bhi spot ho sakta hai, sirf post nahi.

> **Note:** Tree par best spot sabse door wale jode ke beech me hota hai, isliye sirf wahi doori matter karti hai.

## Hal tak pahuncho

### Example 1: saat spots ki seedhi line

Keepers spots 1, 7, 2 aur 3 par hain. Sabse door joda 1 aur 7 hai, doori 6. Spot 1 ko chhutti do to 2 se 7 tak bachta hai, doori 5. Spot 7 ko chhutti do to 1 se 3 tak, doori 2. Doosra choice jeetta hai aur jawab 1 hai.

**Kyun ye example?** Dono siron se bahut alag result aata hai, isliye dono try karne padte hain.

### Brute force

Har meeting ke liye har chhutti wala keeper aur har spot try karo. Meetings, keepers aur spots teeno multiply hote hain, 20000 par bekaar.

### Optimal

Best spot tak sabse lambi walk bulaye gaye keepers ke diameter ka aadha hai, upar round karke. Jo keeper chune hue door wale jode ka sira nahi, use chhutti dene se wo joda bacha rehta hai, to sirf do siron par vichaar karo. Do sets ke union ka door wala joda unke siron se banta hai, chahe sets overlap karein, to sparse table kisi bhi block ko kuch distance queries me de deta hai. Har sire ke liye usse pehle wale block ko baad wale block se jodo.

## Code likho

Input padho, `meetingTimes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:night-keepers-meet-one-excused-run]]

Time complexity O((n + m) log n + q) hai aur extra space O((n + m) log n) hai.

Aam galti: Door wale jode ka ek hi sira try karna, ya aadha neeche round karna.

**Range se ek item hatana ho to sirf wahi items hatane layak hain jo jawab tay karte hain.**
