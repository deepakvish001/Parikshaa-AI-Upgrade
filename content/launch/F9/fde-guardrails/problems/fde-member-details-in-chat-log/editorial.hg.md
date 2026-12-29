## Samasya

**Message ko emails, phones aur PAN chhupa kar lautao, baaki sab bina chhue.**

```text
Input                                                       Output
3                                                           {"text": "Call me on [phone ..210], policy POL-88."}
{"text": "Call me on +91 98765 43210, policy POL-88."}      {"text": "Bill sent from [email]. PAN is [PAN]"}
{"text": "Bill sent from r.k@post.in. PAN is ABCDE1234F"}   {"text": "Is my father covered?"}
{"text": "Is my father covered?"}
```

Phone mein sirf 210 bachta hai, yaani aakhri teen digits. Email aur PAN poore jaate hain, aur teesre message mein chhupane ko kuch nahi hai.

## Samasya samjho

- Kam chhupana leak hai. Zyada chhupana bhi galti hai: jo claim number gayab ho gaya, use dhoondha nahi ja sakta.
- Teeno searches ka kram bhi rule ka hissa hai.
- Log mein bacha hua `+91` nuksaan nahi karta, par tab text tay kiye hue roop mein nahi rehta.

> **Note:** Patterns sirf wahi dhoondhte hain jiska ek roop ho. Naam aur bimaari ka koi roop nahi hota, isliye log kaun padhe, iska alag rule phir bhi chahiye.

## Hal tak pahuncho

### Example 1: hospital se ek pita ka message

"write 7000011111@mail.in, bill 70000111112" lo. Email wali search pehla shabd poora le leti hai. Phone wali search ko bill number mein gyarah digits dikhte hain, aur das ke har group ke bagal mein ek digit hai. Isliye sirf `[email]` lagta hai.

**Kyun ye example?** Wahi das digits dono jagah hain, aur sirf unke padosi batate hain ki wo kya hain.

### Brute force

Har letter par haath se dekho ki yahan se email, phone ya PAN shuru hota hai ya nahi. Sahi hai par lamba hai, aur har rule kai lines mein bikhar jaata hai.

### Optimal

Har roop ko ek pattern mein likho. Padosi ko pehle aur baad mein jhaank kar dekha jaata hai, match mein liye bina. Pehle emails badlo, phir phones unke aakhri teen digits ke saath, phir PAN. Text teen baar padha jaata hai.

## Code likho

Input padho, `hide_details` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per message hai aur extra space O(n) hai.

Aam galti: Pattern ko sirf un messages par test karna jinme phone hai. Use claim numbers aur amounts par bhi chalao; galat hits wahin milte hain.

**Mask tab sahi hai jab wo har detail chhupaye aur uske alawa kuch nahi.**
