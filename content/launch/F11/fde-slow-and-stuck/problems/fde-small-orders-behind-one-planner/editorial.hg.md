## Samasya

**Din ko chala kar dekho aur likho ki har file kab shuru hoti hai, jab ek customer ke computers par limit ho.**

```text
Input
1
{"computers": 2, "per": 1, "files": [["Rosewood", 0, 10], ["Gill", 2, 10], ["Rosewood", 3, 4], ["Zoya", 4, 1]]}

Output
{"as_it_was": {"longest": {"Gill": 0, "Rosewood": 7, "Zoya": 8}, "starts": [0, 2, 10, 12]}, "with_the_rule": {"longest": {"Gill": 0, "Rosewood": 7, "Zoya": 8}, "starts": [0, 2, 10, 12]}}
```

Rosewood ki ek file 10 tak chalti hai aur Gill ki ek 12 tak. 3 par aayi file Zoya ki file se pehle aayi thi, isliye pehla khaali computer use milta hai, aur Zoya ko 12 par doosra.

## Samasya samjho

- Limit wo ginti hai jo abhi chal raha hai, jo ruka hai wo nahi.
- Jo file nahi chal sakti wo peeche walon ko nahi rokti, aur apni jagah bhi nahi khoti.
- Planner ki files ruki hon tab bhi computer khaali reh sakta hai. Ye niyam ki keemat hai, aur owner ko ye `longest` mein dikhni chahiye.

> **Note:** Chaar aur computers ek din ke liye madad karte. Planner bas aath par apni files bhar deta.

## Hal tak pahuncho

### Example 1: do computers aur ek ki limit wala studio

0 par files aati hain: planner ki do, 6 second ki ek ek, aur Gill ki ek, 2 second ki. 0 par planner ki pehli aur Gill ki file shuru hoti hain. 2 par ek computer khaali hai, par planner use nahi le sakta. 6 par planner ki doosri shuru hoti hai.

**Kyun ye example?** 2 se 6 tak ek computer jaan boojh kar khaali hai, agle chhote order ke liye taiyaar.

### Brute force

Har mauke par saari files aur saara chalta kaam phir se dekho. Times sahi aate hain aur chhote din ke liye theek hai, par har kadam poori queue jitna mehnga hai.

### Optimal

Sirf do cheezein haalat badalti hain: file khatam hoti hai ya file aati hai. Khatam hone ke times heap mein rakho aur agle aise mauke par jaao. Pehle computers khaali karo, phir nayi files jodo, phir baanto. Har customer ki apni queue ho to sirf unki aage wali files milani hain, aur limit se neeche walon mein sabse chhota number agla hai.

## Code likho

Input padho, `replay` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * (c + log m)) per call, for c customers with waiting files hai aur extra space O(n) hai.

Aam galti: Aage wali file ka customer limit par ho to wahin ruk jaana. Tab niyam haalat aur bigaadta hai: computers khaali hain aur sab phir bhi rukte hain.

**Ek par limit lagao, aur baakiyon ko aage nikalne do.**
