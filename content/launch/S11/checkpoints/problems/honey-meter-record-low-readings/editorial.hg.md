## Samasya

**Wo din gino jin par meter nayi sabse kam value dikhata hai, aur unme aakhri batao.**

```text
Input       Output
2           4 6
10 10 7 8   3 2
5 10 7 8
```

8 se meter ek din ke step se do baar 3 girta hai. Phir chaar din ka step chahiye, jo 2 girata hai aur day 6 par 0 tak pahunchta hai.

## Samasya samjho

- Reading v wale record ke baad sirf wo step maayne rakhta hai jo reading ko 1 se v tak girata hai.
- Agla record aisa sabse chhota step hai, record day se gina hua.
- Reading 0 ko koi nahi tod sakta.

> **Note:** N aur m sau crore tak hain, to na din ek-ek chal sakte hain na records.

## Hal tak pahuncho

### Example 1: baar-baar chalne wala step

m = 100, a = 90 aur b = 99 lo. Ek din reading ko 10 girata hai, to days 1 se 9 records hain, readings 89 se 9 tak. Nau ke nau ek division 99 // 10 se aate hain. 10 ke neeche ek din wala step kaam nahi aata.

**Kyun ye example?** Isse dikhta hai ki records ko groups me lena kyun zaroori hai.

### Brute force

Har din simulate karo aur sabse kam reading yaad rakho. Ek line ke liye ye sau crore steps ho sakte hain.

### Optimal

Meter ke do moves rakho: sabse achha girna (down, down_days din) aur sabse achha chadhna (up, up_days din). Down agar reading se bada nahi, to utni baar lagao jitni reading aur din ki limit dein. Down bada ho to use chadhav jod kar chhota karo: har juda chadhav girne ko up se kam karta hai aur up_days din aur leta hai. Sirf utne jodo jitne reading ke andar aane ke liye chahiye, taaki koi kaam ka step na chhoote. Chadhna bada ho to use ek division me girne se chhota karo. Ye din ginne wala Euclid algorithm hai, to karib log m rounds lagte hain.

## Code likho

Input padho, `recordLows` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:honey-meter-record-low-reading-run]]

Time complexity O(T · log m) hai aur extra space O(1) hai.

Aam galti: Girne wale move ko ek division me poora chhota kar dena. Beech ki step lengths chhoot jaati hain, aur unme se kuch record deti hain.

**Linear function modulo m ke prefix minima Euclidean algorithm par chalte hain.**
