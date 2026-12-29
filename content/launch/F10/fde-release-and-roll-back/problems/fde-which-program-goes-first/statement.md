A release for the metro is a bundle of new versions of several programs: the fare server, the clock service, the ticket screens. Some of them ask another program for something that only its newer version can do. Last month the screens went first, asked the old fare server for "day passes", and every machine showed an error for twenty minutes.

**Write `plan_night(release, installed)`.**

- `release`: for each program of the bundle, `{"version": "3.2.0", "needs": {"clock": "1.4.0"}}`. `needs` names other programs, each with the **oldest version** that will do.
- `installed`: the version of each program that runs at the metro today. A program that is new to the metro is not there.

Versions are compared number by number, so `1.10.0` is newer than `1.9.0`. For every need, look in this order:

1. The version **installed today** is new enough: nothing to wait for, even if the bundle also brings a newer one.
2. The bundle brings a version that is new enough: this program goes in a **later wave** than that one.
3. Neither: the need is missing.

Return one of these dicts:

- `{"missing": [[program, needed program, version], …]}` with all missing needs, sorted, if there is any;
- otherwise `{"circle": [names]}`, sorted, if programs wait for each other in a circle, so that no order exists. Name only programs that are **on** a circle, not those that merely wait behind one;
- otherwise `{"waves": [[names], …]}`: every program in the earliest wave it can go in, the names in a wave sorted. All programs of a wave are installed at the same time.
