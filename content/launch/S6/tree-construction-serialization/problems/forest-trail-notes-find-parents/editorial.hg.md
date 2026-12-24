## Samasya

**Guide ke notes padho aur har spot ka parent batao.**

```text
Input               Output
9                   0 1 2 1
1 1 1 0 0 0 1 0 0
```

Spot 2 aur 3, spot 1 ke neeche left side banate hain. Spot 4 tab aata hai jab wo sab band ho chuka hai, isliye wo spot 1 ke right me lagta hai.

## Samasya samjho

- `1` ek asli spot hai, aur `0` wo trail jo hai hi nahi.
- `1` ke baad pehle uska poora left hissa aata hai, phir poora right hissa.
- Spots ko unke `1` ke order me number milta hai, aur pehle ka parent `0` hai.

> **Note:** Notes me parent ka number kahin nahi likha. Likhne ka order hi sab kuch batata hai.

## Hal tak pahuncho

### Example 1: chhoti left trail ke baad right trail

Notes 1 1 0 0 1 0 0 lo. Spot 1 likha gaya. Spot 2 uski left jagah me jaata hai. Do zero spot 2 ki dono jagah band karte hain. Agla `1` spot 3 hai, spot 1 ki right jagah me. Parents 0 1 1 hain.

**Kyun ye example?** Spot 3, spot 2 ke neeche nahi hai, jabki spot 2 theek uske pehle likha gaya tha. Seedha andaza isi case me galat hota hai.

### Brute force

Recursive reader har `1` par spot banata hai aur phir khud ko do baar call karta hai. Ye sahi hai, par ek line me 100000 spots ho to calls bahut gehri jaati hain aur crash ho sakta hai.

### Optimal

Har spot ki do khaali jagah socho. Agla note hamesha sabse nayi khaali jagah bharta hai, isliye in jagahon ke owners stack par rakho. Shuru me ek jagah jiska owner `0` hai. Har note ek owner pop karta hai. `1` ho to us owner ko parent likho aur naya spot do baar push karo.

## Code likho

Input padho, `spotParents` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:forest-trail-notes-find-parent-run]]

Time complexity O(m) hai aur extra space O(m) hai.

Aam galti: pichhle spot ko parent maan lena. Ye tabhi chalta hai jab walk neeche ja rahi ho, wapas aane ke baad fail hota hai.

**Gap marks wala preorder record khaali jagahon ke stack se padha ja sakta hai.**
