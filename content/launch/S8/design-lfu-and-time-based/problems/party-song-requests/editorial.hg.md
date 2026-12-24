## Samasya

**Sabse zyada request wala gaana bajao, aur barabari me wo jo sabse baad me maanga gaya.**

```text
Input   Output
6       1
R 5     1
R 7     2
R 5     5
P       7
P       5
P
```

Gaana 5, 2 requests se aage hai. Ek baar bajne ke baad 5 aur 7 barabar hain, aur 7 ki request 5 ki bachi hui request se nayi hai.

## Samasya samjho

- Har request bajne tak rehti hai.
- Play ek request hataata hai, chune gaane ki aakhri wali.
- Kuch wait na kare to jawab -1.

> **Note:** Dheron me har waiting request ki ek entry hai, to memory requests ki ginti jitni hai, gaanon ki nahi.

## Hal tak pahuncho

### Example 1: do gaane aur ek late request

2, phir 3, phir 3, phir 2 request karo. Dher 1 me 2, 3 aur dher 2 me 3, 2 hain. Play dher 2 se 2 leta hai, phir 3. Phir dher 1 se 3 aur aakhir me 2.

**Kyun ye example?** Aakhri do play pehli requests ke kram me hote hain, jo dher bina khoje yaad rakhte hain.

### Brute force

Waiting requests kram me rakho, har play par gaane gino aur sabse nayi se scan karo. 20000 requests ke baad 20000 plays karodon steps hain.

### Optimal

Jab gaane ko c-vi waiting request mile, use dher c par daalo. Sabse uncha non-empty dher theek wahi gaane rakhta hai jinki requests sabse zyada hain, naya sabse upar. Pop karne se gaane ki ginti ghatti hai aur uski purani entry neeche wale dher me pehle se hai. Upar wala dher khaali ho to theek neeche wala khaali nahi hota.

## Code likho

Ek `SongQueue` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:party-song-requests-run]]

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: barabari gaane ki pehli request se todna, ya bajne par gaane ki saari requests hataana.

**Har ginti ka ek stack bina sorting ke frequency aur taazgi dono rakhta hai.**
