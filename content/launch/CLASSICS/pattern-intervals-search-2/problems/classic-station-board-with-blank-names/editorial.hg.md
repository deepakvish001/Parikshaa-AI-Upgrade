## Samasya

**Har poochhe gaye naam ki line ek sorted board par dhoondo jisme bahut khali lines hain.**

```text
Input                       Output
8 3                         5 0 -1
agra - - bhopal - goa - -
goa agra delhi
```

Board par agra, bhopal aur goa lines 0, 3 aur 5 par hain. To goa 5 hai aur agra 0. delhi bhopal aur goa ke beech aata, aur wo board par nahi hai.

## Samasya samjho

- Khali line ka koi kram nahi, isliye use compare nahi kar sakte.
- Khali lines hatane ke baad bache naam dictionary order me hain.
- Line numbers 0 se shuru hote hain aur khali lines bhi ginte hain.
- Naam na mile to `-1`.

> **Note:** Ek sawaal ho to khali lines par chalna theek hai. Lagbhag khali board par 40000 sawaal ho to nahi.

## Hal tak pahuncho

### Example 1: aisa beech jiske daayen kuch nahi

Board tea, khali, khali, khali, khali lo aur tea poochho. Range 0 se 4 hai aur beech 2. Line 2 se line 4 tak koi naam nahi, to range 0 se 1 ho jaati hai. Beech 0 hai jo tea dikhata hai, to jawab 0 hai.

**Kyun ye example?** Jo search khali ko word maanti hai, ya khali par haar maan leti hai, wo is board par fail hoti hai.

### Brute force

Har sawaal ke liye poora board upar se padho. 40000 lines aur 40000 sawaalon par ye ek billion se zyada comparisons hain.

### Optimal

Pehle `named[i]` bharo, `i` par ya uske baad ki pehli naam wali line, neeche se upar chalte hue. Phir har naam ke liye range aadhi karo. `mid` par `line = named[mid]` lo. `line > high` ho to `mid` se `high` tak sab khali hai, `high = mid - 1` karo. Wahan ka word naam hai to ruk jao. Chhota hai to `low = line + 1`. Warna `high = mid - 1`. Range har baar kam se kam aadhi hoti hai.

## Code likho

Input padho, `findStations` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-station-board-with-bla-run]]

Time complexity O(n + q log n) hai aur extra space O(n) hai.

Aam galti: khali beech ko word ki tarah compare karna. Wo har naam se chhota lagta hai aur search ko galat taraf bhej deta hai.

**Beech ki value gayab ho to sabse paas wali asli value udhaar lo, aur jis hisse me koi nahi use hata do.**
