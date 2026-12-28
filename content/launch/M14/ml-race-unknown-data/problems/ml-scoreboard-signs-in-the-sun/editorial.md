## Problem

**Name the painted sign in each new photo, although its place and the light are different every time.**

```text
Input                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               Output
1                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   1 0
3 0 2 1 2
1 577 572 575 571 578 576 575 577 573 576 573 571 578 573 578 572 572 575 576 579 577 576 575 581 574 571 574 580 575 575 573 572 579 576 579 579 573 573 575 577 577 576 573 578 580 579 576 573 572 574 579 575 576 577 578 576 568 574 579 576 576 582 579 647 575 649 578 645 650 573 580 572 584 582 577 573 572 572 580 575 648 579 573 581 579 576 573 579 579 580 574 651 580 645 575 652 569 571 579 577 574 574 574 575 578 653 578 645 648 574 651 567 575 574 571 576 576 579 574 571 652 579 653 574 577 582 577 576 576 574 573 575 576 647 579 575 578 644 578 574 577 575 573 573 572 578 578 573 574 574 575 576 574 577 569 577 573 573 566 572 576 575 570 578 576 567 569 574 581 571 578 576 576 577 577 572 578 583 575 577 574 576 573 576 580 577 584 579 577 577 580 575 577 575 576 578
0 386 386 379 382 379 384 382 385 381 382 380 386 385 379 383 382 428 382 428 379 381 382 384 383 381 383 381 389 381 383 433 429 430 379 385 383 380 380 382 382 383 382 379 379 380 387 382 429 382 431 379 380 382 383 384 382 385 382 430 428 427 377 382 424 380 382 384 383 378 381 382 380 382 431 379 382 381 380 383 380 382 382 384 384 381 380 429 383 385 429 427 429 381 382 379 381 383 381 390 386 381 380 380 377 382 385 385 381 384 382 383 387 386 377 380 384 377 380 382 381 378 385 384 384 379 383 385 381 383 381 382 381 377 382 384 380 383 379 384 380 376 379 384 381 382 386 383 385 382 385 384 380 381 379 383 385 385 380 389 383 387 385 383 377 387 384 385 380 382 381 382 384 385 380 384 385 382 382 383 382 384 383 386 384 383 383 383 382 378 383 382 383 381 384 385 384
397 397 393 397 396 398 395 393 394 397 394 393 399 394 399 399 394 398 393 395 395 396 395 399 396 393 396 395 393 399 395 396 392 394 394 393 394 396 397 398 396 393 397 396 393 395 395 396 396 396 397 397 395 399 392 395 398 395 396 395 389 396 397 398 395 393 396 395 395 393 395 394 397 396 393 393 396 393 396 397 397 394 395 399 394 396 396 394 397 395 393 396 395 392 395 395 397 398 398 398 396 397 395 395 435 394 436 392 435 434 395 398 397 397 399 398 398 396 393 396 397 435 395 397 395 395 397 393 396 396 402 395 435 396 435 399 435 397 396 394 397 393 394 397 399 397 435 398 437 435 395 432 395 396 395 399 394 396 391 399 396 433 393 437 395 395 398 396 393 396 397 398 394 396 435 394 395 396 434 394 398 396 399 393 396 398 396 397 399 398 393 394 394 401 399 394
378 378 383 382 383 379 380 380 381 381 381 380 377 376 382 386 376 380 385 377 382 380 375 376 381 381 380 379 378 381 377 375 382 383 379 375 375 378 378 382 380 384 378 380 382 383 377 377 378 382 382 383 382 380 380 376 381 381 382 377 383 376 375 429 380 425 379 380 375 383 382 382 380 380 379 378 381 428 425 425 381 380 381 379 377 379 380 377 380 377 380 381 384 382 428 380 429 379 381 379 378 380 381 377 377 424 429 426 378 378 431 383 376 377 381 383 376 381 382 381 426 380 376 378 377 381 378 379 375 386 378 382 381 428 383 384 427 422 430 379 382 379 375 383 385 376 376 380 373 384 381 379 381 379 383 382 379 383 379 379 380 378 378 381 380 376 379 381 379 382 381 380 380 376 386 379 381 378 381 381 377 380 378 379 381 378 375 381 380 378 380 384 381 380 377 379
```

Each new photo has one old photo that covers it almost fully after sliding, and the other sign leaves paint uncovered at every shift.

## Understand The Problem

- A sign keeps its size and stands upright, so only shifts are needed.
- The light has a level, a strength and a steady slope.
- There are very few old photos of each sign, so there is little to learn from but much is known about the camera.

> **Note:** With 14 by 14 readings and 6 by 6 signs there are 81 places. One old photo shows one of them, so a method that must see every place is lost.

## Coming Up With The Solution

### Example 1: a row of six readings

The old row is 0 9 0 9 0 0 and the new row is 2 3 13 5 15 7. The new row climbs by 1 a step: without 2 3 4 5 6 7 it is 0 0 9 0 9 0. In place, the products add up to 0. Moved by one, they add up to 81 + 81 = 162.

**Why this example?** Light alone and shift alone would each leave the two rows different.

### Brute force

Keep the bright places of each old photo as a list and slide the list over the new photo. It needs a rule for bright, but it is short and nearly as good.

### Optimal

Fit a level and two slopes to each photo by least squares and subtract them. The paint pulls the sheet a little, equally little for all photos of a sign. Scale each photo to length one. For a pair, the sum of products at a shift says how well they cover each other; the best shift counts. A Fourier transform on a padded square gives all shifts at once. Average over the old photos of a sign and take the largest.

## Writing The Solution

Read the input, call `name_signs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n q s^2 log s) and the extra space is O(n s^2).

Common mistake: Taking off only the average light. Under a slanting sun the light and dark ends then match each other better than any paint.

**Remove what changes for no reason, search over what you cannot remove, and only then compare.**
