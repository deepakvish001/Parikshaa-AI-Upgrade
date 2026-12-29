## Samasya

**Makers aur wrappers se fares jodo, aur test ko ek part badli hui apni copy do.**

```text
Input                       Output
7                           53 3
rate main meter 10          108 3
rate main toll 2
sum main all 2 meter toll
plus main meter 5
ask main all 4
fake main test meter 100
ask test all 4
```

Wrapper ke saath meter 45 deta hai aur toll 8. Copy mein bina wrapper ka 100 wala meter hai, isliye 108 aata hai, aur baaki sab parts pehle jaise hain.

## Samasya samjho

- Wrapper khud ek `Fare` hai, isliye part maangne wale ko uska pata nahi chalta.
- Badla hua part bina wrapper ke hai: test ko theek wahi fare dekhna hai jo usne diya.
- Makers ki ginti dikhati hai ki saajha part ek baar bana aur bekaar part kabhi nahi.

> **Note:** Wiring mein wrap karna decorator pattern hai. Iske liye na part badalta hai, na use istemal karne wale.

## Hal tak pahuncho

### Example 1: cap wala meter

Meter har kilometre ke 10 leta hai, phir plus 5, phir 40 ka cap. 3 kilometre ke 35 hain. 4 ke 45 hote, aur cap unhe 40 kar deta hai.

**Kyun ye example?** Cap andar aur plus bahar hota to doosra jawab 45 hota.

### Brute force

Sab kuch haath se jodo, ek baar program ke liye aur phir har test ke liye. Program mein badlav hota hai to kisi test mein chhoot jaata hai.

### Optimal

Makers ka ek map aur wrappers ki lists ka ek map rakho. `build` khaali yaaddasht wala chhota object banata hai, jo makers ke liye `Parts` bhi hai. `replace` dono maps aur lists copy karta hai, ek maker badalta hai aur us part ke wrappers hata deta hai.

```text
   Wiring  ---- build(name) ---->  one set of Parts   get(name)
   provide, wrap                        |
   replace(name, maker)                 | runs the maker once,
      |                                 | then wraps
      v                                 v
   a new Wiring                 wrapper( wrapper( Fare ) )
   (own makers, own wrappers)            each is a Fare: of(km)
```

## Code likho

Ek `Wiring` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(p + w) for a build or a replace, with p parts and w wrappers hai aur extra space O(p + w) hai.

Aam galti: Sirf bahar wala map copy karna. Phir dono wirings ke paas wahi lists hain, aur test mein juda wrapper asli program ka kiraya badal deta hai.

**Test ko wiring ki copy badalne do, wiring ko kabhi nahi.**
