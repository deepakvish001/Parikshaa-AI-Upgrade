## Samasya

**Jis position par do ya zyada station hain, wahan upar se doosra station do.**

```text
Input         Output
6             5
1 2 3 4 5 6
```

Station 1 position 0 par pehla hai. 5 aur 6 do row neeche position 0 par hain, aur 5 pehle milta hai, to jawab 5.

## Samasya samjho

- Position yaani right kadam minus left kadam.
- Sirf doosra station chahiye, na pehla na aakhri.
- Output me west positions pehle aati hain.

> **Note:** Row-dar-row chalne par stations theek usi rank ke kram me milte hain jo statement me diya hai.

## Hal tak pahuncho

### Example 1: ek mod jo wapas aata hai

`4 2 7 -1 9` lo. Station 4 position 0 par, 2 -1 par, 7 1 par. 9, 2 ki right line hai, to 0 par aur 4 se neeche. Position 0 ka doosra station 9 hai. Baaki positions par ek hi hai. Jawab 9.

**Kyun ye example?** Ye dikhata hai ki doosra station left side ke andar gehrai se aa sakta hai.

### Brute force

Har position ke liye poora tree ghoomo, wahan ke stations rakho, row se sort karo aur doosra lo. Lambi tirchhi line par ye quadratic hai.

### Optimal

Junction ko position 0 ke saath queue me daalo. Stations kram se nikaalo. Har ek ki position ka count ek badhao, aur count 2 ho jaaye to uska number save karo. Left child ko position minus 1 aur right child ko plus 1 ke saath daalo. Aakhir me saved numbers west se east padho.

## Code likho

Input padho, `secondStations` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:second-station-seen-from-above-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: depth first walk karna. Wo usi position ke upar wale station se pehle gehre station tak pahunch sakta hai.

**Jab rank ka matlab upar pehle ho, to tree par row-dar-row chalo.**
