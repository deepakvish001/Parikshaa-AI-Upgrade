## Samasya

**Kaunsi class se log mein har desk ke parts tay order mein aate aur ulte order mein jaate dikhte hain?**

```text
Input   Output
2       in a1.chair
1 a1    in a1.lamp
2 b c   in a1.stand
        open a1
        close a1
        out a1.stand
        out a1.lamp
        out a1.chair
        ---
        in b.chair
        in b.lamp
        in b.stand
        open b
        in c.chair
        in c.lamp
        in c.stand
        open c
        close c
        out c.stand
        out c.lamp
        out c.chair
        close b
        out b.stand
        out b.lamp
        out b.chair
        ---
```

Batch do mein pehle desk b banta hai, phir desk c. Ant mein c pehle destroy hota hai: uski close line, phir stand, lamp aur chair. Desk b usi tarah baad mein.

## Samasya samjho

- Parts members hone chahiye, taaki wo apne desk jitni der zinda rahein.
- Log mein `open` line teeno parts ke baad aati hai, aur `close` unse pehle.

> **Note:** initializer list ka order kuch tay nahi karta; declaration ka order karta hai.

## Hal tak pahuncho

### Example 1: k7 naam ka ek desk

Desk k7 banate waqt pehle string `id` banti hai, phir `chair`, phir `lamp`, phir `stand`, aur tabhi body chalti hai jo `open k7` print karti hai. Destroy karte waqt pehle destructor ki body chalti hai, to `close k7` aata hai, aur phir members jaate hain: `stand`, `lamp`, `chair`, aur string.

**Kyun ye example?** isse dono rules dikhte hain, banate waqt body members ke baad aur destroy karte waqt body members se pehle.

### Brute force

Koi aathon lines `cout` se haath se print kar sakta hai. Yahan text wahi aata hai, par wo lamba hai, aur `Part` kuch aur print kare ya naya part jude to toot jaata hai.

### Optimal

Members ko chair, lamp, stand ke order mein declare karo aur initializer list mein har ek ko uska label do. Constructor body mein `open` aur destructor body mein `close` print karo. Baaki language karti hai: banate waqt members body se pehle, destroy karte waqt ulta. Batch ke locals par bhi yahi rule lagta hai.

## Code likho

Ek `ReadingDesk` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total desks) hai aur extra space O(k) hai.

Aam galti: constructor body ke andar parts ko bina naam ke objects banana, to har ek apni line khatam hote hi chala jaata hai.

**Jo aakhir mein banta hai wo sabse pehle destroy hota hai.**
