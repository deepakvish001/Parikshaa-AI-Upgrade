## Samasya

**Har naye photo ka painted sign batao, jabki uski jagah aur light har baar alag hai.**

```text
Input                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               Output
1                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   1 0
3 0 2 1 2
1 577 572 575 571 578 576 575 577 573 576 573 571 578 573 578 572 572 575 576 579 577 576 575 581 574 571 574 580 575 575 573 572 579 576 579 579 573 573 575 577 577 576 573 578 580 579 576 573 572 574 579 575 576 577 578 576 568 574 579 576 576 582 579 647 575 649 578 645 650 573 580 572 584 582 577 573 572 572 580 575 648 579 573 581 579 576 573 579 579 580 574 651 580 645 575 652 569 571 579 577 574 574 574 575 578 653 578 645 648 574 651 567 575 574 571 576 576 579 574 571 652 579 653 574 577 582 577 576 576 574 573 575 576 647 579 575 578 644 578 574 577 575 573 573 572 578 578 573 574 574 575 576 574 577 569 577 573 573 566 572 576 575 570 578 576 567 569 574 581 571 578 576 576 577 577 572 578 583 575 577 574 576 573 576 580 577 584 579 577 577 580 575 577 575 576 578
0 386 386 379 382 379 384 382 385 381 382 380 386 385 379 383 382 428 382 428 379 381 382 384 383 381 383 381 389 381 383 433 429 430 379 385 383 380 380 382 382 383 382 379 379 380 387 382 429 382 431 379 380 382 383 384 382 385 382 430 428 427 377 382 424 380 382 384 383 378 381 382 380 382 431 379 382 381 380 383 380 382 382 384 384 381 380 429 383 385 429 427 429 381 382 379 381 383 381 390 386 381 380 380 377 382 385 385 381 384 382 383 387 386 377 380 384 377 380 382 381 378 385 384 384 379 383 385 381 383 381 382 381 377 382 384 380 383 379 384 380 376 379 384 381 382 386 383 385 382 385 384 380 381 379 383 385 385 380 389 383 387 385 383 377 387 384 385 380 382 381 382 384 385 380 384 385 382 382 383 382 384 383 386 384 383 383 383 382 378 383 382 383 381 384 385 384
397 397 393 397 396 398 395 393 394 397 394 393 399 394 399 399 394 398 393 395 395 396 395 399 396 393 396 395 393 399 395 396 392 394 394 393 394 396 397 398 396 393 397 396 393 395 395 396 396 396 397 397 395 399 392 395 398 395 396 395 389 396 397 398 395 393 396 395 395 393 395 394 397 396 393 393 396 393 396 397 397 394 395 399 394 396 396 394 397 395 393 396 395 392 395 395 397 398 398 398 396 397 395 395 435 394 436 392 435 434 395 398 397 397 399 398 398 396 393 396 397 435 395 397 395 395 397 393 396 396 402 395 435 396 435 399 435 397 396 394 397 393 394 397 399 397 435 398 437 435 395 432 395 396 395 399 394 396 391 399 396 433 393 437 395 395 398 396 393 396 397 398 394 396 435 394 395 396 434 394 398 396 399 393 396 398 396 397 399 398 393 394 394 401 399 394
378 378 383 382 383 379 380 380 381 381 381 380 377 376 382 386 376 380 385 377 382 380 375 376 381 381 380 379 378 381 377 375 382 383 379 375 375 378 378 382 380 384 378 380 382 383 377 377 378 382 382 383 382 380 380 376 381 381 382 377 383 376 375 429 380 425 379 380 375 383 382 382 380 380 379 378 381 428 425 425 381 380 381 379 377 379 380 377 380 377 380 381 384 382 428 380 429 379 381 379 378 380 381 377 377 424 429 426 378 378 431 383 376 377 381 383 376 381 382 381 426 380 376 378 377 381 378 379 375 386 378 382 381 428 383 384 427 422 430 379 382 379 375 383 385 376 376 380 373 384 381 379 381 379 383 382 379 383 379 379 380 378 378 381 380 376 379 381 379 382 381 380 380 376 386 379 381 378 381 381 377 380 378 379 381 378 375 381 380 378 380 384 381 380 377 379
```

Har naye photo ke liye ek purana photo hai jo khiskane par use lagbhag poora dhak leta hai, aur doosra sign har shift par kuch paint khula chhodta hai.

## Samasya samjho

- Sign ka size wahi rehta hai aur wo seedha hota hai, isliye sirf shifts chahiye.
- Light mein ek level, ek taakat aur ek lagataar dhalaan hai.
- Har sign ke purane photos bahut kam hain, isliye seekhne ko thoda hai par camera ke baare mein bahut kuch pata hai.

> **Note:** 14 by 14 readings aur 6 by 6 signs mein 81 jagah hoti hain. Ek purana photo unmein se ek dikhata hai, isliye jis tareeke ko har jagah dekhni ho wo haar jaata hai.

## Hal tak pahuncho

### Example 1: chhah readings ki ek row

Purani row 0 9 0 9 0 0 hai aur nayi row 2 3 13 5 15 7. Nayi row har step par 1 chadhti hai: 2 3 4 5 6 7 hatane par wo 0 0 9 0 9 0 hai. Usi jagah par products ka jod 0 hai. Ek khiskane par jod 81 + 81 = 162 hai.

**Kyun ye example?** Sirf light ya sirf shift theek karne se dono rows alag hi rehti hain.

### Brute force

Har purane photo ki chamakti jagah ki list rakho aur list ko naye photo par khiskao. Isme chamak ka ek niyam chahiye, par ye chhota hai aur lagbhag utna hi achha.

### Optimal

Har photo par least squares se ek level aur do dhalaan fit karke ghatao. Paint sheet ko thoda kheenchta hai, par ek sign ke saare photos mein barabar thoda. Har photo ko length ek par lao. Ek jodi ke liye kisi shift par products ka jod batata hai ki wo ek doosre ko kitna dhakte hain; sabse achha shift gina jaata hai. Padded square par Fourier transform saare shifts ek saath deta hai. Ek sign ke purane photos par average lo aur sabse bada chuno.

## Code likho

Input padho, `name_signs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n q s^2 log s) hai aur extra space O(n s^2) hai.

Aam galti: Sirf average light hatana. Tirchhi dhoop mein tab halke aur dark sire ek doosre se kisi bhi paint se behtar milte hain.

**Jo bina wajah badalta hai use hatao, jo hata nahi sakte uspar search karo, aur tabhi milao.**
