## Samasya

**Aisa tanki object banao jo kabhi na chhalke aur bataye ki sach mein kitna hila.**

```text
Input           Output
6               70
tank roof 100   30
fill roof 70    100
fill roof 50    40
level roof      40
drain roof 40
space roof
```

70 litre andar jaate hain. Phir 50 mein se sirf 30 aate hain, isliye `fill` 30 return karta hai aur level 100 hai. 40 nikalne ke baad space 40 hai.

## Samasya samjho

- `capacity` constructor se aati hai aur kabhi nahi badalti. `level` har call ke saath badalta hai.
- `space()` yaad rakhne wala teesra number nahi hai. Wo hamesha `capacity - level` hai.
- Har object ke apne do number hain. Ek tanki bharne se baaki waise hi rehti hain.

> **Note:** Class naksha hai; har `new` tanki ek object hai jiski apni state hai.

## Hal tak pahuncho

### Example 1: hostel ke bathroom ki do baaltiyan

Baalti A mein 10 aa sakta hai aur 8 hai, B mein 5 aa sakta hai aur 2 hai. A se 6 daalo: `drain` 6 return karta hai, `fill` 3, aur 3 wapas jaate hain. A mein 5, B mein 5, milakar ab bhi 10.

**Kyun ye example?** Jod wahi rehta hai sirf isliye ki dono call sach return karti hain.

### Brute force

Level program mein khule number ki tarah rakho aur jahan bhi paani hile wahan jaanch likho. Har nayi jagah wahi do jaanch chahiye, aur kabhi na kabhi ek chhoot jaati hai.

### Optimal

Level ko class ke andar rakho aur use sirf `fill` aur `drain` badlein. Dono pehle minimum se `moved` nikaalte hain, phir level utna badalte hain, phir wahi return karte hain. "0 se capacity tak" ka niyam ab ek hi jagah hai, aur koi caller use tod nahi sakta.

```text
   the program ------------> WaterTank   (one object for each tank)
   keeps tanks by name  0..* - capacity   fixed at the start
                             - level      0 .. capacity
                             + fill(litres)   -> litres moved
                             + drain(litres)  -> litres moved
                             + level()
                             + space()
```

## Code likho

Ek `WaterTank` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a call hai aur extra space O(1) hai.

Aam galti: Level sahi badalna par wo number return karna jo maanga gaya tha. Ek tanki par sab sahi lagta hai; do tankiyon ke beech pehli baar daalte hi paani hawa se ban jaata hai.

**Object ko apne number ki raksha khud karne do, aur use batane do ki usne sach mein kya kiya.**
