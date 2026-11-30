Judge tumhare program ko 2 limits deta hai: **time limit** aur **memory limit**, aksar 256 MB. Ye lesson memory ke baare me hai: tumhare variables kahan rehte hain, kitni jagah lete hain, aur kuch programs kuch bhi print karne se pehle crash kyun ho jaate hain.

Ek aam kahani: tum `main` ke andar `int a[10000000];` likhte ho, aur program pehle hi test par Runtime Error se mar jaata hai, chhote se input par bhi. 10^7 `int` sirf lagbhag 38 MB hai, 256 MB se bahut neeche. To galat kya hua? Array **stack** par gaya, aur stack memory limit se bahut chhota hota hai.

Lesson ke aakhir tak tum problem dekh kar bol paoge: "`long long` ka 5000 × 5000 grid lagbhag 191 MB hai; fit hota hai, aur use local variable nahi hona chahiye".
