Tumne program likha aur sample par sahi jawab aaya. Submit kiya, aur judge bola **Time Limit Exceeded**. Code sahi tha. Bas bade tests ke liye bahut dheema tha.

Ye chapter sikhata hai ki ye baat submit karne se **pehle** kaise dikhe. Idea simple hai: gino ki code kitna kaam karta hai, n ke formula ki tarah, jahan n input ka size hai. Phir formula ka sirf wo hissa rakho jo sabse tez badhta hai. Us hisse ko code ka **Big-O** kehte hain.

Program ka time hi kyun na naap lein? Kyunki time computer, compiler aur test par nirbhar karta hai. Ginti nahi karti. Agar pata hai ki tumhara code lagbhag n² steps karta hai aur n 10^5 tak ho sakta hai, to pata hai ki use lagbhag 10^10 steps chahiye. Lagbhag 10^8 simple steps per second ke hisaab se ye 100 second hai. Koi judge itna intezaar nahi karta.

Memory bhi aise hi chalti hai. n × n numbers ki table n = 100 par maasoom lagti hai, aur n = 10^4 par 400 MB ki hai. Ginti ye bhi batati hai.

Maths tumhare paas pichhle chapter se hai: powers, log₂ n, jod ke formule aur harmonic jod. Ab use asli loops par lagayenge. Aakhir tak tum nested loop dekh kar kuch seconds me uska Big-O bol doge, aur C++ aur Java ke wo chhupe kharch jaan loge jo "ek line" ke code ko chupke se dheema bana dete hain.
