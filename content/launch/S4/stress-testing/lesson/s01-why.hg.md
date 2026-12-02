Tumne ek tez solution likha. Wo 2 ya 3 sample tests pass karta hai. Tum submit karte ho, aur judge kehta hai **Wrong Answer on test 7**. Judge test 7 nahi dikhaata. Tum code dobara padhte ho aur wo sahi lagta hai. Contest me time gawaane ka ye sabse aam tareeka hai. Placement test ke online round me ye aur bura hai, kyunki aksar tumhe sirf itna dikhta hai ki kitne tests pass hue.

Ek **stress test** wo chhupa hua test tumhare liye dhoondh deta hai. Tum 3 chhote programs likhte ho:

- ek **brute force**: dheema, par itna seedha ki tum us par bharosa karo;
- tumhara **tez** solution: jise tum submit karna chahte ho;
- ek **generator**: ye ek **seed** se bana 1 chhota random input print karta hai.

Phir ek **compare loop** dono solutions ko hazaaron generated inputs par chalata hai. Wo pehle aise input par rukta hai jahan 2 outputs alag hon, aur use print karta hai. Wo input chhota hota hai, to tum use ek minute me haath se jaanch sakte ho, aur wo seedha bug ki taraf ishaara karta hai.

Iske hisse tum pehle dekh chuke ho. S3 me problem-solving method ke step 4 ne kaha tha "tez version ko brute force ke against stress test karo", aur local setup wale chapter ne compile karna, `< in.txt` ke saath chalana aur outputs ko `diff` se compare karna sikhaaya. Ye chapter un tukdon ko ek aadat bana deta hai jise set up karne me lagbhag 5 minute lagte hain, contest ke beech me bhi.

**Ye kahan kaam aata hai:**

- **Contests:** aise WA ke baad jise tum 2 minute me samjha na pao, aur aisa greedy idea submit karne se pehle jis par tumhe pakka bharosa nahi.
- **ICPC:** 1 teammate brute aur generator likhta hai jab doosra code padhta hai. 3 log, 1 computer: stress test computer ka achha use karta hai.
- **Interviews:** "Main ise chhote random inputs par brute force ke against test karunga" kehna bahut mazboot baat hai, aur dikhata hai ki tum jaante ho tumhara idea galat bhi ho sakta hai.
- **Ye stage:** is lesson ke baad ke 10 problems me har ek ka ek lubhaane wala tez idea hai jo samples pass karta hai aur ek hidden test par fail hota hai. Har editorial wo stress test dikhata hai jo use pakadta hai.
