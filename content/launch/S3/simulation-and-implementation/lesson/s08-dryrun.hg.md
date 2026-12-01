Ek chhoti machine par cycle shortcut dekho. Display 1 digit x dikhata hai. Har tick par x ban jaata hai (x · x + 1) % 10. Shuruaat 3 se hai, aur hume tick 10^18 ka digit chahiye.

Har frame me `x`, tick `t`, aur 10 digits ke liye `firstSeen` dikhte hain (dash yaani "abhi tak nahi dikha"). Array bharta jaata hai: tick 0 par 3, phir 0, 1, 2, 5, 6 aur 7. Tick 7 par digit phir se 0 hai, aur `firstSeen[0]` me pehle se 1 hai. To cycle tick 1 se shuru hoti hai aur uski length 7 − 1 = 6 hai. Tick 0 tail hai.

Chhalaang: (10^18 − 1) % 6 = 3, to tick 10^18 wahi digit dikhata hai jo tick 1 + 3 = 4, yaani 5. Program ne 10^18 ki jagah 7 kadam kiye.
