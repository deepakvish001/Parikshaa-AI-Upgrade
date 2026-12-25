## Samasya

**Ek walk par ek hi rang ke sabse zyada lanterns nikalo, ya galiyon me loop ho to -1 print karo.**

```text
Input   Output
5 4     3
abaca
1 2
1 3
3 4
4 5
```

Stall 1 ka rang a hai. Walk stalls 3, 4 aur 5 par jaati hai jinke rang a, c aur a hain. Isse rang a ke teen lanterns milte hain.

## Samasya samjho

- Galiyan sirf apni disha me chalti hain.
- Score ek hi rang dekhta hai, jo us walk par sabse zyada dikha.
- Kahin bhi koi bhi loop ho to -1, chahe uske rang kaam ke na hon.

> **Note:** Best walk kisi aise stall se shuru ho sakti hai jisme koi gali nahi aati.

## Hal tak pahuncho

### Example 1: ek rang jo der se jeetta hai

5 stalls ki ek seedhi line lo, rang b, b, a, a, a. Stall 2 par b 2 ke saath aage hai. Stall 3 par rang a ka sirf 1 hai, aur stall 4 par 2, b ke barabar. Stall 5 par uske 3 ho jaate hain aur wo jeet jaata hai. To jawab 3 hai.

**Kyun ye example?** Line ke zyadatar hisse me rang a peeche hai. Jo table sirf leader rakhe wo use bhool jaayega.

### Brute force

Har stall se har walk chalo aur uske rang gino. Walks ki ginti har fork par double ho sakti hai, isliye ye jaldi fail hota hai.

### Optimal

Loop na ho to topological sort aisa order deta hai jisme har gali aage jaati hai. Har stall par 26 counts rakho: us par khatam hone wali walk me har rang ke sabse zyada lanterns. Stall uthne tak uske aane wale counts poore ho chuke hote hain. Uska apna rang jodo, phir 26 counts ko maximum ke saath agle stalls ko bhejo. Sabse bada number hi jawab hai. Agar n se kam stalls uthe, to baaki loop par ya uske peeche hain.

## Code likho

Input padho, `mostSameColour` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-most-lanterns-of-one-c-run]]

Time complexity O(26 · (n + m)) hai aur extra space O(26 · n + m) hai.

Aam galti: har stall par sirf leading rang rakhna, ya stalls ko number ke kram me process karna.

**Jab state chhoti ho, jaise 26 letters, to use poora topological order ke saath le chalo.**
