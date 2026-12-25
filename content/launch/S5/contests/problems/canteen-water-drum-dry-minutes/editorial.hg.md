## Samasya

**Poore din ke dry minutes aur gire hue litres gino.**

```text
Input     Output
10 40 2   21 3
25 4
5 8
```

Time ke kram me visits 5 aur 25 par hain. Pehle wale me 3 litre girte hain, aur 10 aur 11 minute ke dry hisse hain.

## Samasya samjho

- Minute 0 par drum bhara hai.
- `C` se upar ka paani usi waqt chala jaata hai.
- Aakhri visit ke baad bhi din minute `T` tak chalta hai.

> **Note:** Do visits ke beech kuch nahi badalta, bas paani har minute ek kam hota hai.

## Hal tak pahuncho

### Example 1: khaali drum intezaar me

4 litre ka drum, 12 minute ka din aur minute 7 par 9 litre ka ek visit lo. Drum minute 4 se khaali hai, to 3 minute dry. Pour me 4 bachta hai aur 5 girta hai. Phir 4 litre ke saath 5 minute bache hain, to 1 aur dry.

**Kyun ye example?** Isme dono tarah ka nuksaan hai, aur visit ke baad wala din ka aakhri hissa bhi.

### Brute force

Har minute par chalo. 10^12 minutes ke saath ye kabhi khatam nahi hota.

### Optimal

Visits ko minute se sort karo. Har ek ke liye pichhle se ab tak ka gap utne litre use karta hai jitne drum me hain; baaki gap dry hai. Phir pour jodo, `C` se upar wala gira hua gino aur level wapas `C` par karo. Aakhri visit ke baad `T` tak ka gap bhi waise hi nipatao.

## Code likho

Input padho, `drumDay` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:canteen-water-drum-dry-minutes-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: aakhri visit ke baad wala hissa bhool jaana, ya ek hi minute ke do visits me se sirf ek rakhna.

**Jab lambe time me kam cheezein hoti hon, to event se event par jump karo.**
