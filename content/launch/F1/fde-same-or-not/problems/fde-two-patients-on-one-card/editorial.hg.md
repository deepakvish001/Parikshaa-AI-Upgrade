## Samasya

**Cards ko aise jodo ki koi bhi merge baad mein wapas ho sake aur uske baad ka kuch na khoye.**

```text
Input
1
{"ops": [["add", 11, {"name": "Asha Rao", "phone": "9820012345", "power": "-1.50"}], ["add", 12, {"name": "Usha Rao", "phone": "9820012345", "power": null}], ["merge", 11, 12], ["visit", 11, "glasses 4 May"], ["show", 12], ["undo", 1], ["show", 12]]}

Output
[1, {"name": "Asha Rao", "number": 11, "phone": "9820012345", "power": "-1.50", "visits": ["glasses 4 May"]}, ["glasses 4 May"], {"name": "Usha Rao", "number": 12, "phone": "9820012345", "power": null, "visits": []}]
```

Jab tak dono ek card hain, 12 par 11 ka data dikhta hai. Undo ke baad uske apne fields wapas hain, aur 4 May ki visit poochhne ke liye batayi jaati hai.

## Samasya samjho

- Visit apni parchi ke number ke saath jaati hai, badla hua field living card par rehta hai.
- Merges kisi bhi kram mein undo ho sakte hain, sirf aakhri wala nahi.
- `undo` shak wale notes lautata hai. Un ka faisla nahi karta.

> **Note:** Har merge ke saath rakho ki kisne, kab aur kyun kiya. Galat merge ke baad pehla sawaal hota hai ki usi rule ne aur kitne banaye.

## Hal tak pahuncho

### Example 1: chain mein teen cards

Card 3 card 2 mein jaata hai, phir 2 card 1 mein. Pehla merge undo karo: sirf 3 se 2 ka link kat-ta hai. Card 2 ab bhi 1 ke andar hai, aur 3 apne phone aur visits ke saath akela hai.

**Kyun ye example?** Pehle merge se pehle ki card 2 ki saved copy lagate, to uski card 1 ke andar wali jagah kho jaati.

### Brute force

Sab kuch log mein likho aur har jawab shuru se nikalo: kaun kiske andar hai, kaunse notes uske hain. Sahi hai aur jaanchna aasaan, par har `show` poori history padhta hai.

### Optimal

Har card ko uske apne fields, badhti ginti wale apne notes, upar ka link aur andar ke cards ki list do. `merge` do living cards ke beech ek link lagata hai. `show` card se neeche tak jama karta hai aur notes ko ginti se sort karta hai. `undo` link kaat-ta hai aur rakhe hue card ke wo notes padhta hai jo merge ki ginti ke baad hain.

## Code likho

Ek `Cards` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k + v log v) for a show of k cards with v visits; the other calls follow one chain of links hai aur extra space O(q) hai.

Aam galti: Merge ke waqt rakhe hue card ke khaali fields bhar dena. Undo tak sab same dikhta hai, aur phir kisi ko nahi pata ki wo phone kiska tha.

**Jo kaha gaya use rakho, jo dikhana hai use nikalo, aur har faisla khula rehta hai.**
