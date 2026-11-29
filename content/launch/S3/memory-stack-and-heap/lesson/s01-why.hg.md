Judge tumhare program ko 2 limits deta hai: **time limit** aur **memory limit**, aksar 256 MB. Pichhle 2 lessons time ke baare me the. Ye lesson memory ke baare me hai: tumhare variables kahan rehte hain, kitni jagah lete hain, aur kuch programs kuch bhi print karne se pehle hi crash kyun ho jaate hain.

Ek aam kahani suno. Tum `main` ke andar `int a[10000000];` likhte ho, aur program pehle hi test par Runtime Error se mar jaata hai, khaali input par bhi. Memory limit 256 MB thi, aur 10^7 `int` sirf 40 MB hai. To galat kya hua? Array **stack** par gaya, aur stack memory limit se bahut chhota hota hai.

Yahi idea doosre crashes bhi samjhata hai: aisa recursion jo 10^6 calls gehra jaata hai, aur Java ka `ArrayList<Integer>` jo tumhare plan se 5 guna zyada memory leta hai.

Lesson ke aakhir tak tum kisi problem ko dekh kar kuch seconds me bol paoge: "`long long` ka 5000 × 5000 grid 200 MB hai, fit hota hai, aur use local variable nahi hona chahiye".
