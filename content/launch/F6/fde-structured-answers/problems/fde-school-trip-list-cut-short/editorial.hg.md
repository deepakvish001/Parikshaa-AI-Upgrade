## Samasya

**Kate hue jawabon se lambi list jodo, bina aadhe records, bina repeats aur bina kabhi na rukne wale loop ke.**

```text
Input
1
{"travellers": [{"ref": "T1", "name": "Om Prakash Iyer"}, {"ref": "T2", "name": "Asha Rao"}, {"ref": "T3", "name": "Dev"}], "room": 85, "style": "spaced", "repeats": 0, "before": {}, "after": {}}

Output
{"answer": {"complete": true, "travellers": [{"name": "Om Prakash Iyer", "ref": "T1"}, {"name": "Asha Rao", "ref": "T2"}, {"name": "Dev", "ref": "T3"}]}, "calls": [0, 1]}
```

Pehli reply mein ek poora traveller hai aur agle ka ek tukda. Doosri call kehti hai ki T1 aa chuka hai, aur T2 shuru se phir aata hai.

## Samasya samjho

- `cut` batata hai ki kuch gaayab hai, ye nahi ki kya.
- Traveller tab pakka hai jab uska apna closing bracket aa gaya ho.
- `complete` jawab ka hissa hai: agent ko pata hona chahiye ki naam gaayab hain.

> **Note:** Ek baar mein das travellers bhi maang sakte ho. Isse text kam katta hai, par limit tokens mein gini jaati hai, naamon mein nahi, isliye ye code rakho.

## Hal tak pahuncho

### Example 1: aisi list jiske doosre item mein meal hai

Text hai `{"travellers":[{"ref":"A"},{"ref":"B","meal":{"kind":"veg"}`. Reader A leta hai, comma chhodta hai aur B par shuru karta hai. Andar ka meal band hai, par B nahi, isliye padhna fail hota hai aur hum rukte hain. Agli call `["A"]` bhejti hai.

**Kyun ye example?** Text ka aakhri bracket kuch to band karta hai, par traveller ko nahi.

### Brute force

Ant se har closing bracket tak wapas jao, jo do brackets kam hain wo jodo, aur poora text padhne ki koshish karo. Travellers wahi milte hain, par lamba text har bracket ke liye phir padha jaata hai.

### Optimal

List ki shuruaat dhoondho. Wahan se decoder ko ek ek object padhne do; wo object aur uske baad ki jagah deta hai. Pehli naakaami hi cut hai. Uske bahar calls ka ek loop aur `ref` se bana dict: wo repeats hataata hai, kram rakhta hai, aur uska size batata hai ki kuch naya aaya ya nahi.

## Code likho

Input padho, `whole_list` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k · s) per case, k calls and s characters in a reply hai aur extra space O(s) hai.

Aam galti: Jo khula hai use bas band kar dena. Nateeja padha to jaata hai, aur "Asha" ko bina surname aur bina allergy ke seat mil jaati hai.

**Jo kat gaya wo galat nahi, gaayab hai, isliye use maango.**
