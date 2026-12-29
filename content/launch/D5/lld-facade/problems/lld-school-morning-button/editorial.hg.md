## Samasya

**Gate, lights aur ghanti ke aage ek hi method rakho.**

```text
Input            Output
3                north gates open
school north 3   north light 1
hand north 2     north light 3
start north      north bell 3
                 north lit 2
```

Gate band hain aur khulte hain. Kamra 2 pehle se jala hai, isliye kamre 1 aur 3 ki light jalti hai. Ghanti bajti hai aur 2 return hota hai.

## Samasya samjho

- Teeno systems pehle se hain aur apna kaam theek karte hain.
- Kami ek aisi jagah ki hai jo kram aur jaanch jaanti ho.
- Log systems ko seedhe bhi chalate hain, isliye unka haal kabhi bhi badal sakta hai.

> **Note:** Isi ko facade kehte hain: kai systems ke aage ek aasaan chehra, aur systems phir bhi apne aap chal sakte hain.

## Hal tak pahuncho

### Example 1: do kamron ka chhota school

Guard haath se gate kholta hai. Pehla start unhe khula paata hai, kamre 1 aur 2 jalata hai aur 2 return karta hai. Koi kamra 1 bujha deta hai. Agla start sirf kamra 1 jalata hai aur 1 return karta hai.

**Kyun ye example?** Doosra start dikhata hai ki class kamron ko phir se dekhti hai, kisi purane note par bharosa nahi karti.

### Brute force

Har caller khud gate khole, light jalaye aur ghanti bajaye. Chalta hai, par kram aur jaanch kai jagah likhe jaate hain. Chautha system aaya to sab jagah badalna padega.

### Optimal

Teeno objects constructor mein `SchoolMorning` ko do aur wo unhe rakhe. `start()` ek ke baad ek system se poochta hai aur kaam karta hai. Class ke paas objects aur kamron ki ginti ke alawa koi state nahi, isliye kuch purana nahi pad sakta. Wo systems ko khud nahi banati, isliye har school apne la sakta hai.

```text
   program (one button)            guard, teachers (by hand)
        |  start()                      |
        v                               |
   SchoolMorning                        |
    |      |       |                    |
    v      v       v                    |
  Gates  Lights   Bell  <---------------+
  isOpen isOn     ring
  open   on
```

## Code likho

Ek `SchoolMorning` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(rooms) for a start hai aur extra space O(1) hai.

Aam galti: Facade ke andar `opened` jaisa field rakhna. Tab tak sahi hai jab tak guard gate na khole ya raat unhe band na kare, kyunki facade ko koi nahi batata.

**Facade kaam ka kram jaanta hai, aur systems apna haal khud jaante hain.**
