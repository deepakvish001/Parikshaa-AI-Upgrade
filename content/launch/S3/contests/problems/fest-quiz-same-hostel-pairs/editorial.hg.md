## Samasya

**Same hostel aur alag branch wale students ke pairs gino.**

```text
Input   Output
5       3
1 10
1 20
2 10
1 10
2 30
```

Hostel 1 me branches 10, 20, 10 hain, jisse do mixed pairs bante hain; hostel 2 me ek mixed pair hai.

## Samasya samjho

- Team do students ka unordered pair hai.
- Hostel same aur branch alag honi chahiye.
- Ginti 32 bits se aage ja sakti hai.

> **Note:** Har pair ek hi baar gino, jab uska doosra student padha jaaye.

## Hal tak pahuncho

### Example 1: ek chhota hostel

Ek hostel me branches is kram me 5, 5, 6, 7 hain. Students 0, 0, 2 aur 3 partners jodte hain. Total 5 hai.

**Kyun ye example?** Dohraayi hui branch aapas me pair nahi banni chahiye.

### Brute force

Saare pairs check karo. 70000 students par ye karib 2.4 billion checks hain.

### Optimal

Students ko ek ek karke padho. Naye student ke partners uske hostel ke pehle wale students hain, bas wo nahi jinki branch bhi wahi hai. Ek map hostel se ginti ka rakho aur doosra (hostel, branch) pair se ginti ka. Antar total me jodo, phir dono maps update karo.

## Code likho

Input padho, `quizPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fest-quiz-same-hostel-pairs-run]]

Time complexity O(n log n) or O(n) with hashing hai aur extra space O(n) hai.

Aam galti: hostel plus branch se ek key banana, jisse alag pairs takraa jaate hain.

**"Same A, alag B" ko "same A" minus "same A aur B" se gino.**
