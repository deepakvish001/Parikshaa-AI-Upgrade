## Samasya

**Teeno stages ke log, aur noon par jagah badalne wale, aise chuno ki disk kabhi na bhare aur shaam tak har sheet upload ho jaaye.**

```text
Input
2
{"sheets": [60, 60, 60, 0, 0, 0], "rates": [[30, 10, 30], [30, 10, 30], [30, 10, 30], [30, 30, 10], [30, 30, 10], [30, 30, 10]], "noon": 3, "room": 120, "prices": [300, 300, 300], "move_price": 50, "budget": 3100}
{"sheets": [60, 60, 60, 0, 0, 0], "rates": [[30, 10, 30], [30, 10, 30], [30, 10, 30], [30, 30, 10], [30, 30, 10], [30, 30, 10]], "noon": 3, "room": 120, "prices": [300, 300, 300], "move_price": 400, "budget": 3600}

Output
{"scan": 2, "read": 6, "upload": 2, "move": 2}
staff:ok disk:ok evening:ok cost:ok
{"scan": 2, "read": 6, "upload": 4, "move": 0}
staff:ok disk:ok evening:ok cost:ok
```

Noon tak read dheema hai aur uske baad upload. Isliye 6 readers me se 2 jagah badalte hain, 2 naye log nahi rakhne padte.

## Samasya samjho

- Pipeline us slot me utni hi tez hai jitni uski sabse dheemi stage.
- Bahar pade paper ka kuch nahi lagta. Sheet scan se upload tak disk par jagah leti hai.
- Ek sheet ko kam se kam 3 slots chahiye, isliye aakhri sheets sab stages ki raftaar tay karti hain.

> **Note:** Judge tumhare design ko hamare design se nahi milata. Wo tumhare design ke saath wahi din chalata hai.

## Hal tak pahuncho

### Example 1: zyada scanners, zyada bhari disk

Maan lo 2 readers ek slot me 10-10 sheets karte hain aur 80 sheets paper par hain. Scan ek slot me 20 ho to scanned ka dher 20 par rehta hai. Scan 40 ho to wo 40, phir 60 ho jaata hai. Readers phir bhi unhi 4 slots ke baad khatam karte hain.

**Kyun ye example?** Tez stage shaam ko paas nahi laayi. Usne dher ko bas muft jagah se mehengi jagah par pahuncha diya.

### Brute force

15 guna 15 guna 15 log aur 29 moves milakar 97,875 design hain, aur har ek ko poora din chalana padta hai.

### Optimal

Stage aage kya deti hai ye uske baad ki stages par kabhi nirbhar nahi. Isliye scanners ko har ginti ke liye ek baar nikaalo, aur readers ko har ginti aur move ke liye ek baar. Bache sirf uploaders. Wo zyada hon to disk jaldi khaali hoti hai aur nuksaan kabhi nahi hota, isliye aadha-aadha karke 4 runs me sabse kam tikne wale mil jaate hain. Scanners ke saath aisa nahi chalta: zyada scanners shaam ko sudharte hain aur disk ko bigaadte hain, isliye saari gintiyan aazmao. Jo ab tak ke sabse achhe design se mehenga ho use chhod do.

## Code likho

Input padho, `plan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(scan · read · move · slots · log(upload)) hai aur extra space O(slots) hai.

Aam galti: Har stage me uske apne sabse bure ghante jitne log rakhna. Dheemi stage badalti hai to wahi log uske saath ja sakte hain.

**Har ghante ki sabse dheemi stage dhoondo, haath wahan bhejo, aur usse pehle ki stages ko aage mat bhaagne do.**
