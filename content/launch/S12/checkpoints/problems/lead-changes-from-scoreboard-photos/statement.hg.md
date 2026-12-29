**Scoreboard ki `n` photos se batao ki zyada se zyada kitne lead changes ho sakte the. Agar koi counting order saari photos nahi dikha sakta, to `-1` lautao.**

- Do candidates hain, A aur B. Scoreboard `0 - 0` se shuru hota hai, aur har ballot ek side ko theek 1 vote deti hai.
- Photo `i` me A ke `a[i]` aur B ke `b[i]` votes dikhte hain. Photos kisi bhi order me hain.
- Counting sabse aakhri photo par ruk gayi thi.
- Candidate **lead leta hai** jab uske votes doosre se strictly zyada ho jaate hain.
- **Lead change** tab hota hai jab koi candidate lead le aur usse pehle lead karne wala doosra candidate tha.
- Beech me tie se kuch nahi badalta. Sabse pehli baar lead lene wala lead change nahi gina jaata.

Function `maxLeadChanges(a, b)` likho (Python aur C me: `max_lead_changes`).
