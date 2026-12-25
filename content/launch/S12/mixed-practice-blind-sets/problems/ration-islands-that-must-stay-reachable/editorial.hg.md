## Samasya

**Sabse kam causeways jodo ki koi ek break do ration islands ko alag na kare.**

```text
Input   Output
5 5 2   1
4 5
1 2
2 3
3 1
3 4
1 5
```

Sample 1 me islands 1, 2 aur 3 ek ring banate hain, to wo jude rehte hain. Sirf 4 aur 5 wale causeways kisi ration island ko kaat sakte hain. 4 se 5 tak ek naya causeway dono par ring bana deta hai, to jawab 1 hai.

## Samasya samjho

- Causeway tabhi matter karta hai jab uske bina koi ration island doosre tak na pahunch sake.
- Jo islands ration list me nahi hain wo kat sakte hain.
- Ek hi jodi ke beech do causeways ek doosre ko bachate hain.

> **Note:** Ek hi ration island ho to jawab 0 hai, map kitna bhi kamzor ho.

## Hal tak pahuncho

### Example 1: teen baahon wala star

Beech me island 1 lo aur ration islands 2, 3, 4 ek-ek causeway par. Teen sire hain. Naya causeway 2-3, 2 aur 3 ki baahon ko bachata hai. 4 ki baah abhi akeli hai, to doosra causeway 4-2 chahiye.

**Kyun ye example?** Siron ki odd ginti dikhati hai ki upar round kyu karte hain.

### Brute force

0, 1, 2, ... naye causeways ka har set try karo aur har causeway ko ek baar todo. 30 islands par hi sets ki ginti bekaabu ho jaati hai.

### Optimal

Jis causeway ke tootne se map do hisson me bat jaaye wo bridge hai. Ek ration island se low values wali ek depth-first search chalao. Island v me aane wali tree edge bridge hai jab `low[v]` parent ke entry time se bada ho. Wo zaroori tabhi hai jab v ke neeche koi ration island ho, kyunki root wali side me ek pehle se hai. Jo tree edges bridge nahi hain unhe disjoint set se jodo, to har safe group ek point ban jaata hai. Zaroori bridges in points ke beech ek tree banate hain. Us tree ke har sire ko naya causeway chahiye, aur ek causeway zyada se zyada do siron ke kaam aata hai. Siron ko tree ke aar-paar jodne se har edge cover ho jaati hai, to jawab (sire + 1) ko 2 se bhaag hai.

## Code likho

Input padho, `newCauseways` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ration-islands-that-must-stay-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: parent edge ki jagah parent island ko skip karna. Tab double causeway bhi bridge dikhta hai.

**Sirf kaam ke bridges rakho, phir siron ki jodi banao.**
