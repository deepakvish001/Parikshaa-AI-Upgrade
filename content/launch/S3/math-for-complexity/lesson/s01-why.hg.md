"Ye code kaafi tez hai" bolne se pehle thoda maths chahiye. Mushkil maths nahi: kuch powers, ek tarah ka logarithm, jod ke 2 formule aur 1 table. Bas itna hi hai ye lesson.

Ye kyun zaroori hai? Judge tumhare program ko lagbhag **1 second** deta hai. 1 second me computer lagbhag **10^8 simple steps** karta hai (ek jod, ek tulna, array se ek read). To har problem ka asli sawaal ye hai: *sabse bade input par mera code kitne steps lega?* Iska jawab dene ke liye loops ginne padte hain, aur loops powers, logs aur jod me ginte hain.

Yahi maths ye bhi batata hai ki **number kitna bada ho sakta hai**. 2^62 me 19 digit hain; 1 + 2 + … + 10^9 lagbhag 5 · 10^17 hai. Agar ye size dimaag me andaaza laga sako, to judge ke Wrong Answer bolne se pehle hi `long long` (C++) ya `long` (Java) chun loge.

Lesson ke aakhir tak tum `n = 10^5` dekh kar kuch seconds me bol paoge: "n² matlab 10^10, bahut dheema; n log n lagbhag 1.7 · 10^6, theek hai".
