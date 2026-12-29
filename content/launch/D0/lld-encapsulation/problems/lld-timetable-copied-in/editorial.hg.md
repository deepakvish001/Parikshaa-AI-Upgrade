## Samasya

**Aisi list se plan banao jise koi aur edit karta rehta hai, aur vaada karo ki plan waisa hi rahega jaisa jaancha gaya.**

```text
Input               Output
8                   ok
put art 540 580     art
put maths 600 660   free
build               maths
at 540              100
at 580              art:540-580 maths:600-660
at 659
busy
periods
```

Minutes 540 se 579 art ke hain, aur 580 free hai kyunki end shaamil nahi hota. Do lambaiyan, 40 aur 60, milkar 100 hain.

## Samasya samjho

- Jaanch tabhi kaam ki hai jab uske baad koi periods ko badal na sake.
- Shuru mein do cheezein saajhi hain: list, aur uska har `Period`.
- Constructor throw kare to koi adhoora object nahi banta, aur purana timetable chalta rehta hai.

> **Note:** Jis object mein use badalne wala koi method na ho, use immutable kehte hain.

## Hal tak pahuncho

### Example 1: Sunday ki coaching class

Draft mein physics 70 se 90 hai, phir english 30 se 70. Copy sort hoti hai: english, physics. 70, 70 se neeche nahi, isliye theek hai, aur busy 60 hai. Ab draft ki physics 40 par khiskayi jaati hai. Draft mein takraav hai, par timetable ab bhi 80 par physics kehta hai.

**Kyun ye example?** Banne ke baad draft aur plan alag raaste jaate hain, aur baat yahi hai.

### Brute force

Di hui list rakho aur har sawaal par use dekho. Likhne mein chhota hai. Par tab plan ek haalat mein jaancha gaya aur doosri mein padha jaata hai, aur jaanch ke baad takraav andar aa sakta hai.

### Optimal

Constructor ko poori copy se shuru karo: nayi list aur naye periods. Copy ko sort karo, taaki sirf padosiyon ko milana pade. Koi galat ho to throw karo, aur copy ko sabse aakhir mein rakho. Koi doosra method use nahi badalta, isliye kisi doosre ko kuch jaanchna nahi padta. `periods()` usi helper se phir copy karta hai, kyunki padhne wale ko bhi khule fields milte hain.

```text
  the program's draft                     Timetable
  [Period, Period, ...]                   - periods (hidden,
     |                                      sorted, checked)
     |   copy    +-------------------+    -----------------
     +---------> | sort, then check  | -> at(minute)
      list and   +-------------------+    busy()
      periods       |  bad: error         periods()
                    v                        |
               no object is made             v  copies again
                                     [Period, Period, ...]
```

## Code likho

Ek `Timetable` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) to build, O(n) for a question hai aur extra space O(n) hai.

Aam galti: Sirf list ki copy karna. Tab draft mein jodna aur hatana nuksaan nahi karta, par `edit` saajhe `Period` ko phir bhi badal deta hai. Copy se pehle sort karna doosri galti hai: caller ka draft naye kram mein lautta hai.

**Andar lete waqt copy karo, copy ko jaancho, aur bahar dete waqt phir copy karo.**
